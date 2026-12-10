// Утилита сжатия изображений: конвертация в WebP, ресайз до 60KB без потери качества

export interface CompressedImage {
  dataUrl: string;
  blob: Blob;
  originalSize: number;
  compressedSize: number;
  width: number;
  height: number;
  format: string;
  savings: number; // процент экономии
}

export async function compressImage(
  file: File,
  maxSizeKB: number = 60,
  maxWidth: number = 1200,
  maxHeight: number = 900
): Promise<CompressedImage> {
  return new Promise((resolve, reject) => {
    const originalSize = file.size;
    const reader = new FileReader();

    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        // Расчёт оптимальных размеров
        let { width, height } = img;
        const ratio = Math.min(maxWidth / width, maxHeight / height, 1);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context not available'));
          return;
        }

        // Сглаживание для качественного ресайза
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, width, height);

        // Пытаемся WebP сначала, потом JPEG
        const tryFormat = (format: string, quality: number): string => {
          return canvas.toDataURL(format, quality);
        };

        // Бинарный поиск оптимального качества для WebP
        const supportsWebP = canvas.toDataURL('image/webp').startsWith('data:image/webp');
        const targetFormat = supportsWebP ? 'image/webp' : 'image/jpeg';
        const formatName = supportsWebP ? 'WebP' : 'JPEG';

        let lo = 0.1;
        let hi = 0.95;
        let bestDataUrl = tryFormat(targetFormat, hi);
        let bestSize = Math.round((bestDataUrl.length * 3) / 4);

        // Если уже < maxSizeKB, используем максимальное качество
        if (bestSize <= maxSizeKB * 1024) {
          const blob = dataUrlToBlob(bestDataUrl);
          resolve({
            dataUrl: bestDataUrl,
            blob,
            originalSize,
            compressedSize: blob.size,
            width,
            height,
            format: formatName,
            savings: Math.round((1 - blob.size / originalSize) * 100),
          });
          return;
        }

        // Бинарный поиск качества
        for (let i = 0; i < 10; i++) {
          const mid = (lo + hi) / 2;
          const dataUrl = tryFormat(targetFormat, mid);
          const size = Math.round((dataUrl.length * 3) / 4);

          if (size <= maxSizeKB * 1024) {
            bestDataUrl = dataUrl;
            bestSize = size;
            lo = mid;
          } else {
            hi = mid;
          }
        }

        // Если всё ещё больше — уменьшаем размеры
        if (bestSize > maxSizeKB * 1024) {
          const scale = Math.sqrt((maxSizeKB * 1024) / bestSize);
          const newW = Math.round(width * scale);
          const newH = Math.round(height * scale);
          canvas.width = newW;
          canvas.height = newH;
          const ctx2 = canvas.getContext('2d');
          if (ctx2) {
            ctx2.imageSmoothingEnabled = true;
            ctx2.imageSmoothingQuality = 'high';
            ctx2.drawImage(img, 0, 0, newW, newH);
            bestDataUrl = tryFormat(targetFormat, 0.7);
          }
        }

        const blob = dataUrlToBlob(bestDataUrl);
        resolve({
          dataUrl: bestDataUrl,
          blob,
          originalSize,
          compressedSize: blob.size,
          width: canvas.width,
          height: canvas.height,
          format: formatName,
          savings: Math.round((1 - blob.size / originalSize) * 100),
        });
      };

      img.onerror = () => reject(new Error('Failed to load image'));
      img.src = e.target?.result as string;
    };

    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

function dataUrlToBlob(dataUrl: string): Blob {
  const arr = dataUrl.split(',');
  const mime = arr[0].match(/:(.*?);/)?.[1] ?? 'image/webp';
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  while (n--) u8arr[n] = bstr.charCodeAt(n);
  return new Blob([u8arr], { type: mime });
}

export async function compressMultipleImages(
  files: FileList | File[],
  maxSizeKB: number = 60,
  maxFiles: number = 10
): Promise<CompressedImage[]> {
  const fileArray = Array.from(files).slice(0, maxFiles);
  const results: CompressedImage[] = [];

  for (const file of fileArray) {
    if (!file.type.startsWith('image/')) continue;
    try {
      const compressed = await compressImage(file, maxSizeKB);
      results.push(compressed);
    } catch {
      console.warn(`Failed to compress ${file.name}`);
    }
  }

  return results;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} Б`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} КБ`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} МБ`;
}
