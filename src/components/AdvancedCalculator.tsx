import { useState, useMemo, useCallback } from 'react';
import {
  ArrowLeft, Home, Layers, Ruler, PaintBucket,
  Wrench, Palette, Landmark, CheckCircle2, Send, ChevronDown,
  ChevronUp, Info, Zap, ThermometerSun, Shield, RotateCcw,
  Download, Share2, Phone, Calculator, Star, ArrowRight,
  Sparkles, TrendingDown, Clock, Award, Copy, Check, Package
} from 'lucide-react';

interface AdvancedCalculatorProps {
  onBack: () => void;
  isDark: boolean;
}

type HouseShape = 'rectangle' | 'l-shape' | 'u-shape' | 'custom';
type RoofType = 'gable' | 'hip' | 'flat' | 'shed';
type FoundationType = 'screw-piles' | 'strip' | 'slab' | 'ushp' | 'driven-piles';
type FacadeType = 'vinyl-siding' | 'fiber-cement' | 'imitation-wood' | 'plaster' | 'clinker' | 'composite';
type InsulationType = '100' | '125' | '150';
type OspType = '9' | '12';
type FinishLevel = 'none' | 'rough' | 'finish' | 'premium';

interface CalcState {
  area: number;
  height: number;
  shape: HouseShape;
  wallThickness: InsulationType;
  ospThickness: OspType;
  partitionThickness: InsulationType;
  partitionOsp: OspType;
  foundationType: FoundationType;
  roofType: RoofType;
  roofMaterial: string;
  facadeType: FacadeType;
  electrical: boolean;
  plumbing: boolean;
  heating: boolean;
  heatingType: string;
  ventilation: boolean;
  ventilationType: string;
  conditioning: boolean;
  finishLevel: FinishLevel;
  designProject: boolean;
  windowCount: number;
  windowType: string;
  doorCount: number;
  entranceDoor: boolean;
  terrace: boolean;
  terraceArea: number;
  garage: boolean;
  garageArea: number;
  smartHome: boolean;
  name: string;
  phone: string;
  email: string;
}

const initialState: CalcState = {
  area: 100, height: 2.7, shape: 'rectangle',
  wallThickness: '150', ospThickness: '12',
  partitionThickness: '100', partitionOsp: '9',
  foundationType: 'screw-piles', roofType: 'gable', roofMaterial: 'metal',
  facadeType: 'vinyl-siding',
  electrical: true, plumbing: true, heating: true, heatingType: 'electric',
  ventilation: false, ventilationType: 'natural', conditioning: false,
  finishLevel: 'none', designProject: false,
  windowCount: 8, windowType: 'double', doorCount: 5, entranceDoor: true,
  terrace: false, terraceArea: 15, garage: false, garageArea: 25, smartHome: false,
  name: '', phone: '', email: '',
};

const PRICES = {
  sip: {
    '100': { '9': 1200, '12': 1350 },
    '125': { '9': 1400, '12': 1550 },
    '150': { '9': 1600, '12': 1750 },
  } as Record<string, Record<string, number>>,
  foundation: { 'screw-piles': 1800, 'strip': 3500, 'slab': 5000, 'ushp': 7500, 'driven-piles': 2200 } as Record<string, number>,
  roof: { 'gable': 1, 'hip': 1.2, 'flat': 0.85, 'shed': 0.9 } as Record<string, number>,
  roofMaterial: { 'metal': 2500, 'soft': 3200, 'falts': 4500, 'composite': 5500 } as Record<string, number>,
  facade: { 'vinyl-siding': 600, 'fiber-cement': 1200, 'imitation-wood': 900, 'plaster': 1500, 'clinker': 2000, 'composite': 2500 } as Record<string, number>,
  engineering: {
    electrical: 2500, plumbing: 3000,
    heating: { 'electric': 2000, 'gas': 3500, 'heat-pump': 5000, 'floor': 3000 } as Record<string, number>,
    ventilation: { 'natural': 500, 'forced': 1500, 'recuperation': 3500 } as Record<string, number>,
    conditioning: 1500,
  },
  finish: { 'none': 0, 'rough': 3000, 'finish': 6000, 'premium': 10000 } as Record<string, number>,
  windows: { 'single': 8000, 'double': 12000, 'triple': 18000, 'panoramic': 35000 } as Record<string, number>,
  doors: { interior: 5000, entrance: 25000 },
  additional: { terrace: 8000, garage: 15000, smartHome: 2000, designProject: 1500 },
};

// === PANEL CALCULATION ===
interface PanelSpec {
  type: string;
  size: string;
  thickness: string;
  osp: string;
  count: number;
  areaSqm: number;
  icon: string;
  color: string;
}

function calculatePanels(state: CalcState): PanelSpec[] {
  const panels: PanelSpec[] = [];
  const perimeterK = state.shape === 'rectangle' ? 1 : state.shape === 'l-shape' ? 1.15 : 1.3;
  const perimeter = Math.sqrt(state.area) * 4 * perimeterK;

  // Window area deduction (~1.5m² per window) + door deduction (~2m² per door)
  const windowArea = state.windowCount * 1.5;
  const doorArea = state.doorCount * 1.8 + (state.entranceDoor ? 2.1 : 0);
  
  // 1. WALL PANELS: 2500×1250mm
  const wallPanelArea = 2.5 * 1.25; // 3.125 m²
  const totalWallArea = perimeter * state.height - windowArea - doorArea;
  const wallPanelCount = Math.ceil(Math.max(0, totalWallArea) / wallPanelArea);
  
  panels.push({
    type: 'Наружные стены',
    size: '2500 × 1250',
    thickness: `${state.wallThickness} мм`,
    osp: `ОСП-3 ${state.ospThickness} мм`,
    count: wallPanelCount,
    areaSqm: Math.round(wallPanelCount * wallPanelArea * 10) / 10,
    icon: '🧱',
    color: 'blue',
  });

  // 2. PARTITION PANELS: 2500×1250×100mm (always 100mm)
  const partitionPanelArea = 2.5 * 1.25; // 3.125 m²
  // Approximate partition area: ~40% of floor area * height, minus interior doors
  const partitionTotalArea = state.area * 0.4 * state.height - (state.doorCount * 1.8);
  const partitionPanelCount = Math.ceil(Math.max(0, partitionTotalArea) / partitionPanelArea);

  panels.push({
    type: 'Перегородки',
    size: '2500 × 1250',
    thickness: '100 мм',
    osp: 'ОСП-3 9 мм',
    count: partitionPanelCount,
    areaSqm: Math.round(partitionPanelCount * partitionPanelArea * 10) / 10,
    icon: '🔲',
    color: 'green',
  });

  // 3. CEILING PANELS: 2500×625×150mm
  const ceilingPanelArea = 2.5 * 0.625; // 1.5625 m²
  const ceilingPanelCount = Math.ceil(state.area / ceilingPanelArea);

  panels.push({
    type: 'Перекрытие потолка',
    size: '2500 × 625',
    thickness: '150 мм',
    osp: 'ОСП-3 12 мм',
    count: ceilingPanelCount,
    areaSqm: Math.round(ceilingPanelCount * ceilingPanelArea * 10) / 10,
    icon: '⬆️',
    color: 'purple',
  });

  // 4. FLOOR PANELS: 2500×625×150mm — only for pile/strip/driven foundations
  const needsFloorPanels = ['screw-piles', 'strip', 'driven-piles'].includes(state.foundationType);
  if (needsFloorPanels) {
    const floorPanelArea = 2.5 * 0.625; // 1.5625 m²
    const floorPanelCount = Math.ceil(state.area / floorPanelArea);

    panels.push({
      type: 'Перекрытие пола',
      size: '2500 × 625',
      thickness: '150 мм',
      osp: 'ОСП-3 12 мм',
      count: floorPanelCount,
      areaSqm: Math.round(floorPanelCount * floorPanelArea * 10) / 10,
      icon: '⬇️',
      color: 'orange',
    });
  }

  return panels;
}

// === PDF GENERATION (Print-based with full Cyrillic support) ===
function generatePDF(state: CalcState, costs: ReturnType<typeof calculateCosts>, panels: PanelSpec[]) {
  const fp = (n: number) => new Intl.NumberFormat('ru-RU').format(n);
  const date = new Date().toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  const totalPanels = panels.reduce((sum, p) => sum + p.count, 0);

  const shapeNames: Record<string, string> = { 'rectangle': 'Прямоугольный', 'l-shape': 'Г-образный', 'u-shape': 'П-образный', 'custom': 'Нестандартный' };
  const foundNames: Record<string, string> = { 'screw-piles': 'Свайно-винтовой', 'strip': 'Ленточный', 'slab': 'Плитный', 'ushp': 'УШП', 'driven-piles': 'Забивные сваи' };
  const roofNames: Record<string, string> = { 'gable': 'Двускатная', 'hip': 'Четырёхскатная', 'flat': 'Плоская', 'shed': 'Односкатная' };
  const facadeNames: Record<string, string> = { 'vinyl-siding': 'Виниловый сайдинг', 'fiber-cement': 'Фиброцемент', 'imitation-wood': 'Имитация бруса', 'plaster': 'Штукатурка', 'clinker': 'Клинкер', 'composite': 'Композит' };

  const costItems = [
    { label: 'Домокомплект СИП-панели', value: costs.sipTotal },
    { label: 'Фундамент', value: costs.foundation },
    { label: 'Монтаж и сборка', value: costs.assemblyCost },
    { label: 'Кровля', value: costs.roofCost },
    { label: 'Фасадная отделка', value: costs.facadeCost },
    { label: 'Инженерные системы', value: costs.engineeringCost },
    { label: 'Окна и двери', value: costs.windowsCost + costs.doorsCost },
    { label: 'Внутренняя отделка', value: costs.finishCost },
    { label: 'Дополнительные работы', value: costs.additionalCost },
  ].filter(i => i.value > 0);

  const panelRows = panels.map(p => `
    <tr>
      <td style="padding:8px 12px;border-bottom:1px solid #eee;font-size:13px;">${p.icon} ${p.type}</td>
      <td style="padding:8px 12px;border-bottom:1px solid #eee;font-size:13px;text-align:center;">${p.size}</td>
      <td style="padding:8px 12px;border-bottom:1px solid #eee;font-size:13px;text-align:center;">${p.thickness}</td>
      <td style="padding:8px 12px;border-bottom:1px solid #eee;font-size:13px;text-align:center;">${p.osp}</td>
      <td style="padding:8px 12px;border-bottom:1px solid #eee;font-size:13px;text-align:center;font-weight:700;color:#0071e3;">${p.count}</td>
      <td style="padding:8px 12px;border-bottom:1px solid #eee;font-size:13px;text-align:center;">${p.areaSqm}</td>
    </tr>
  `).join('');

  const costRows = costItems.map((item, idx) => `
    <tr style="background:${idx % 2 === 0 ? '#fafafc' : '#fff'};">
      <td style="padding:8px 16px;font-size:13px;color:#555;">${item.label}</td>
      <td style="padding:8px 16px;font-size:13px;text-align:right;font-weight:600;">${fp(item.value)} ₽</td>
    </tr>
  `).join('');

  const html = `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<title>Расчёт СИП-дома ${state.area} м² — Ямастер</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
  * { margin:0; padding:0; box-sizing:border-box; }
  body { font-family:'Inter',system-ui,-apple-system,sans-serif; color:#1d1d1f; background:#fff; }
  @media print {
    body { -webkit-print-color-adjust:exact; print-color-adjust:exact; }
    .no-print { display:none!important; }
    @page { margin:10mm; size:A4; }
  }
</style>
</head>
<body>
  <!-- Print button -->
  <div class="no-print" style="position:fixed;top:20px;right:20px;z-index:100;display:flex;gap:10px;">
    <button onclick="window.print()" style="padding:12px 28px;background:#0071e3;color:#fff;border:none;border-radius:12px;font-size:14px;font-weight:600;cursor:pointer;font-family:inherit;">
      📄 Сохранить как PDF
    </button>
    <button onclick="window.close()" style="padding:12px 28px;background:#f5f5f7;color:#1d1d1f;border:none;border-radius:12px;font-size:14px;font-weight:600;cursor:pointer;font-family:inherit;">
      ✕ Закрыть
    </button>
  </div>

  <div style="max-width:780px;margin:0 auto;padding:20px;">
    <!-- HEADER -->
    <div style="background:linear-gradient(135deg,#0071e3,#0060c0);border-radius:16px;padding:28px 32px;color:#fff;margin-bottom:24px;">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;">
        <div>
          <h1 style="font-size:28px;font-weight:800;letter-spacing:-0.5px;">ЯМАСТЕР</h1>
          <p style="font-size:12px;opacity:0.7;margin-top:4px;">Строим. Надёжно. Навсегда.</p>
        </div>
        <div style="text-align:right;font-size:12px;opacity:0.8;">
          <div>ООО «Ямастер»</div>
          <div>+7 (999) 123-45-67</div>
          <div>info@yamaster.ru</div>
        </div>
      </div>
    </div>

    <!-- TITLE -->
    <h2 style="font-size:22px;font-weight:700;margin-bottom:4px;">Расчёт стоимости СИП-дома</h2>
    <p style="font-size:12px;color:#86868b;margin-bottom:20px;">
      Дата: ${date}${state.name ? ` · Клиент: ${state.name}` : ''}${state.phone ? ` · Тел: ${state.phone}` : ''}
    </p>

    <!-- PARAMETERS -->
    <div style="background:#f5f5f7;border-radius:12px;padding:20px 24px;margin-bottom:20px;">
      <h3 style="font-size:14px;font-weight:700;margin-bottom:12px;color:#0071e3;">📐 Параметры дома</h3>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px 24px;font-size:13px;">
        <div><span style="color:#86868b;">Площадь:</span> <strong>${state.area} м²</strong></div>
        <div><span style="color:#86868b;">Высота потолков:</span> <strong>${state.height} м</strong></div>
        <div><span style="color:#86868b;">Форма:</span> <strong>${shapeNames[state.shape]}</strong></div>
        <div><span style="color:#86868b;">Фундамент:</span> <strong>${foundNames[state.foundationType]}</strong></div>
        <div><span style="color:#86868b;">Стены:</span> <strong>СИП ${state.wallThickness}мм / ОСП ${state.ospThickness}мм</strong></div>
        <div><span style="color:#86868b;">Перегородки:</span> <strong>СИП 100мм / ОСП 9мм</strong></div>
        <div><span style="color:#86868b;">Кровля:</span> <strong>${roofNames[state.roofType]}</strong></div>
        <div><span style="color:#86868b;">Фасад:</span> <strong>${facadeNames[state.facadeType]}</strong></div>
      </div>
    </div>

    <!-- PANELS -->
    <div style="margin-bottom:20px;">
      <h3 style="font-size:14px;font-weight:700;margin-bottom:12px;color:#0071e3;">📦 Спецификация СИП-панелей</h3>
      <table style="width:100%;border-collapse:collapse;border:1px solid #e5e5e7;border-radius:8px;overflow:hidden;">
        <thead>
          <tr style="background:#0071e3;color:#fff;">
            <th style="padding:10px 12px;text-align:left;font-size:12px;font-weight:600;">Назначение</th>
            <th style="padding:10px 12px;text-align:center;font-size:12px;font-weight:600;">Размер, мм</th>
            <th style="padding:10px 12px;text-align:center;font-size:12px;font-weight:600;">Толщина</th>
            <th style="padding:10px 12px;text-align:center;font-size:12px;font-weight:600;">ОСП</th>
            <th style="padding:10px 12px;text-align:center;font-size:12px;font-weight:600;">Кол-во</th>
            <th style="padding:10px 12px;text-align:center;font-size:12px;font-weight:600;">Площадь, м²</th>
          </tr>
        </thead>
        <tbody>${panelRows}</tbody>
        <tfoot>
          <tr style="background:#f0f4ff;font-weight:700;">
            <td colspan="4" style="padding:10px 12px;font-size:13px;">Итого панелей</td>
            <td style="padding:10px 12px;text-align:center;font-size:15px;color:#0071e3;">${totalPanels}</td>
            <td style="padding:10px 12px;text-align:center;font-size:13px;">${panels.reduce((s,p)=>s+p.areaSqm,0).toFixed(1)} м²</td>
          </tr>
        </tfoot>
      </table>
    </div>

    <!-- COSTS -->
    <div style="margin-bottom:20px;">
      <h3 style="font-size:14px;font-weight:700;margin-bottom:12px;color:#0071e3;">💰 Детализация стоимости</h3>
      <table style="width:100%;border-collapse:collapse;border:1px solid #e5e5e7;border-radius:8px;overflow:hidden;">
        <tbody>${costRows}</tbody>
        <tfoot>
          <tr style="background:linear-gradient(135deg,#0071e3,#0060c0);color:#fff;">
            <td style="padding:14px 16px;font-size:16px;font-weight:700;">ИТОГО</td>
            <td style="padding:14px 16px;font-size:20px;font-weight:800;text-align:right;">${fp(costs.total)} ₽</td>
          </tr>
        </tfoot>
      </table>
      <p style="font-size:12px;color:#86868b;margin-top:8px;">Цена за м²: ${fp(costs.pricePerM2)} ₽/м²</p>
    </div>

    <!-- SAVINGS -->
    <div style="background:#e8f5e9;border:1px solid #c8e6c9;border-radius:12px;padding:16px 20px;margin-bottom:20px;">
      <div style="font-size:14px;font-weight:700;color:#2e7d32;margin-bottom:4px;">
        💚 Экономия по сравнению с кирпичным домом: ${fp(costs.savings)} ₽
      </div>
      <div style="font-size:12px;color:#4caf50;">
        Стоимость аналогичного кирпичного дома: ~${fp(costs.brickTotal)} ₽
      </div>
    </div>

    <!-- FOOTER -->
    <div style="border-top:1px solid #e5e5e7;padding-top:16px;margin-top:24px;">
      <p style="font-size:11px;color:#86868b;margin-bottom:4px;">* Расчёт является предварительным. Окончательная стоимость определяется после осмотра участка и составления проекта.</p>
      <p style="font-size:11px;color:#86868b;margin-bottom:4px;">* Цены актуальны на дату расчёта. Гарантия на конструкцию — 25 лет.</p>
      <p style="font-size:11px;color:#86868b;margin-bottom:12px;">* Поэтапная оплата: 30% / 30% / 30% / 10%.</p>
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#555;">
        <div><strong>ООО «Ямастер»</strong> · yamaster.ru</div>
        <div>+7 (999) 123-45-67 · info@yamaster.ru</div>
      </div>
    </div>
  </div>
</body>
</html>`;

  const printWindow = window.open('', '_blank', 'width=900,height=700');
  if (printWindow) {
    printWindow.document.write(html);
    printWindow.document.close();
    // Auto-trigger print dialog for PDF save
    printWindow.onload = () => {
      setTimeout(() => printWindow.print(), 500);
    };
  }
}

// === SHARE FUNCTION ===
async function handleShare(state: CalcState, costs: ReturnType<typeof calculateCosts>, panels: PanelSpec[]): Promise<'shared' | 'copied' | 'error'> {
  const totalPanels = panels.reduce((sum, p) => sum + p.count, 0);
  const fp = (n: number) => new Intl.NumberFormat('ru-RU').format(n);
  
  const text = `🏠 Расчёт СИП-дома от Ямастер

📐 Площадь: ${state.area} м²
🧱 Стены: СИП ${state.wallThickness}мм / ОСП ${state.ospThickness}мм
📦 Всего панелей: ${totalPanels} шт.
💰 Стоимость: ${fp(costs.total)} ₽
📊 Цена за м²: ${fp(costs.pricePerM2)} ₽/м²
💚 Экономия vs кирпич: ${fp(costs.savings)} ₽

🔗 Рассчитайте свой дом на yamaster.ru`;

  if (navigator.share) {
    try {
      await navigator.share({
        title: `Расчёт СИП-дома ${state.area} м² — Ямастер`,
        text,
        url: window.location.href,
      });
      return 'shared';
    } catch {
      // User cancelled or error
    }
  }

  // Fallback: copy to clipboard
  try {
    await navigator.clipboard.writeText(text);
    return 'copied';
  } catch {
    return 'error';
  }
}

// === COST CALCULATION ===
function calculateCosts(state: CalcState) {
  const { area } = state;
  const perimeterK = state.shape === 'rectangle' ? 1 : state.shape === 'l-shape' ? 1.15 : 1.3;
  const perimeter = Math.sqrt(area) * 4 * perimeterK;
  const wallArea = perimeter * state.height;
  const partitionArea = area * 0.4 * state.height;
  const roofK = state.roofType === 'flat' ? 1.05 : state.roofType === 'shed' ? 1.1 : state.roofType === 'gable' ? 1.3 : 1.4;
  const roofArea = area * roofK;
  const sipWalls = Math.round(wallArea * PRICES.sip[state.wallThickness][state.ospThickness]);
  const sipPartitions = Math.round(partitionArea * PRICES.sip[state.partitionThickness][state.partitionOsp]);
  const sipFloor = Math.round(area * PRICES.sip[state.wallThickness]['12']);
  const sipTotal = sipWalls + sipPartitions + sipFloor;
  const foundation = Math.round(area * PRICES.foundation[state.foundationType]);
  const roofCost = Math.round(roofArea * PRICES.roof[state.roofType] * PRICES.roofMaterial[state.roofMaterial]);
  const facadeCost = Math.round(wallArea * PRICES.facade[state.facadeType]);
  let engineeringCost = 0;
  if (state.electrical) engineeringCost += area * PRICES.engineering.electrical;
  if (state.plumbing) engineeringCost += area * PRICES.engineering.plumbing;
  if (state.heating) engineeringCost += area * PRICES.engineering.heating[state.heatingType];
  if (state.ventilation) engineeringCost += area * PRICES.engineering.ventilation[state.ventilationType];
  if (state.conditioning) engineeringCost += area * PRICES.engineering.conditioning;
  engineeringCost = Math.round(engineeringCost);
  const finishCost = Math.round(area * PRICES.finish[state.finishLevel]);
  const windowsCost = state.windowCount * PRICES.windows[state.windowType];
  const doorsCost = (state.doorCount * PRICES.doors.interior) + (state.entranceDoor ? PRICES.doors.entrance : 0);
  let additionalCost = 0;
  if (state.terrace) additionalCost += state.terraceArea * PRICES.additional.terrace;
  if (state.garage) additionalCost += state.garageArea * PRICES.additional.garage;
  if (state.smartHome) additionalCost += area * PRICES.additional.smartHome;
  if (state.designProject) additionalCost += area * PRICES.additional.designProject;
  const assemblyCost = Math.round(area * 5000);
  const total = sipTotal + foundation + roofCost + facadeCost + engineeringCost + finishCost + windowsCost + doorsCost + additionalCost + assemblyCost;
  const brickTotal = Math.round(total * 1.55);
  const savings = brickTotal - total;
  return { sipTotal, foundation, roofCost, facadeCost, engineeringCost, finishCost, windowsCost, doorsCost, additionalCost, assemblyCost, total, pricePerM2: Math.round(total / area), brickTotal, savings };
}

export function AdvancedCalculator({ onBack, isDark }: AdvancedCalculatorProps) {
  const [state, setState] = useState<CalcState>(initialState);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['house', 'sip', 'foundation']));
  const [submitted, setSubmitted] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [shareStatus, setShareStatus] = useState<'idle' | 'copied' | 'shared'>('idle');
  const [pdfGenerating, setPdfGenerating] = useState(false);

  const update = useCallback(<K extends keyof CalcState>(key: K, value: CalcState[K]) => {
    setState(prev => ({ ...prev, [key]: value }));
  }, []);

  const toggleSection = (section: string) => {
    setExpandedSections(prev => {
      const next = new Set(prev);
      if (next.has(section)) next.delete(section); else next.add(section);
      return next;
    });
  };

  const costs = useMemo(() => calculateCosts(state), [state]);
  const panels = useMemo(() => calculatePanels(state), [state]);
  const totalPanelCount = useMemo(() => panels.reduce((sum, p) => sum + p.count, 0), [panels]);

  const fp = (n: number) => new Intl.NumberFormat('ru-RU').format(n);
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true); };

  const onDownloadPDF = useCallback(() => {
    setPdfGenerating(true);
    setTimeout(() => {
      generatePDF(state, costs, panels);
      setPdfGenerating(false);
    }, 300);
  }, [state, costs, panels]);

  const onShare = useCallback(async () => {
    const result = await handleShare(state, costs, panels);
    if (result === 'copied') {
      setShareStatus('copied');
      setTimeout(() => setShareStatus('idle'), 2500);
    } else if (result === 'shared') {
      setShareStatus('shared');
      setTimeout(() => setShareStatus('idle'), 2500);
    }
  }, [state, costs, panels]);

  // Theme classes
  const dark = isDark;
  const bg = dark ? 'bg-[#0a0a0a]' : 'bg-[#fbfbfd]';
  const cardBg = dark ? 'bg-[#141414] border-[#1e1e1e]' : 'bg-white border-gray-100';
  const tp = dark ? 'text-white' : 'text-[#1d1d1f]';
  const ts = dark ? 'text-[#6e6e73]' : 'text-[#86868b]';
  const inputBg = dark ? 'bg-[#1a1a1a] border-[#2a2a2a] text-white placeholder-[#4a4a4a]' : 'bg-[#f5f5f7] border-transparent text-[#1d1d1f]';
  const accent = '#0071e3';

  const steps = [
    { id: 'house', label: 'Дом', icon: <Home className="w-4 h-4" /> },
    { id: 'sip', label: 'Панели', icon: <Layers className="w-4 h-4" /> },
    { id: 'foundation', label: 'Фундамент', icon: <Landmark className="w-4 h-4" /> },
    { id: 'roof', label: 'Кровля', icon: <Home className="w-4 h-4" /> },
    { id: 'facade', label: 'Фасад', icon: <PaintBucket className="w-4 h-4" /> },
    { id: 'engineering', label: 'Инженерия', icon: <Wrench className="w-4 h-4" /> },
    { id: 'windows', label: 'Окна', icon: <Ruler className="w-4 h-4" /> },
    { id: 'finish', label: 'Отделка', icon: <Palette className="w-4 h-4" /> },
    { id: 'additional', label: 'Доп.', icon: <Zap className="w-4 h-4" /> },
  ];

  const panelColorMap: Record<string, string> = {
    blue: dark ? 'from-blue-500/20 to-blue-600/10 border-blue-500/20' : 'from-blue-50 to-blue-100/50 border-blue-200',
    green: dark ? 'from-green-500/20 to-green-600/10 border-green-500/20' : 'from-green-50 to-green-100/50 border-green-200',
    purple: dark ? 'from-purple-500/20 to-purple-600/10 border-purple-500/20' : 'from-purple-50 to-purple-100/50 border-purple-200',
    orange: dark ? 'from-orange-500/20 to-orange-600/10 border-orange-500/20' : 'from-orange-50 to-orange-100/50 border-orange-200',
  };

  const panelTextColorMap: Record<string, string> = {
    blue: 'text-blue-500',
    green: 'text-green-500',
    purple: 'text-purple-500',
    orange: 'text-orange-500',
  };

  return (
    <div className={`min-h-screen ${bg} transition-colors duration-500 antialiased`}>
      {/* ===== HEADER ===== */}
      <header className={`${dark ? 'bg-[#0a0a0a]/95 border-[#1e1e1e]' : 'glass border-white/20'} border-b sticky top-0 z-40 backdrop-blur-xl`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-14 items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={onBack} className={`p-2 rounded-xl ${dark ? 'hover:bg-white/5' : 'hover:bg-black/5'} transition-colors ${tp}`}>
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0071e3] to-[#00c7ff] shadow-lg shadow-[#0071e3]/20">
                  <Calculator className="w-4.5 h-4.5 text-white" />
                </div>
                <div>
                  <span className={`text-sm font-bold ${tp}`}>Ямастер <span className="text-[#0071e3]">Pro</span></span>
                  <p className={`text-[9px] ${ts} -mt-0.5`}>Расширенный калькулятор</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setState(initialState)} className={`p-2 rounded-xl ${dark ? 'hover:bg-white/5 text-[#6e6e73]' : 'hover:bg-black/5 text-[#86868b]'} transition-colors`} title="Сбросить">
                <RotateCcw className="w-4 h-4" />
              </button>
              <a href="tel:+79991234567" className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium ${dark ? 'bg-white/5 text-white/70 hover:bg-white/10' : 'bg-gray-100 text-[#1d1d1f] hover:bg-gray-200'} transition-colors`}>
                <Phone className="w-3.5 h-3.5" /> Звонок
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* ===== HERO BANNER ===== */}
      <section className={`relative overflow-hidden ${dark ? 'bg-[#0a0a0a]' : 'bg-gradient-to-br from-[#f5f5f7] to-white'}`}>
        <div className={`absolute inset-0 ${dark ? 'opacity-30' : 'opacity-0'}`}>
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#0071e3]/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#00c7ff]/10 rounded-full blur-[100px]" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <div className="text-center max-w-3xl mx-auto">
            <div className={`inline-flex items-center gap-2 rounded-full ${dark ? 'bg-[#0071e3]/10 border border-[#0071e3]/20' : 'bg-[#0071e3]/10'} px-4 py-1.5 mb-4`}>
              <Sparkles className="w-3.5 h-3.5 text-[#0071e3]" />
              <span className="text-xs font-medium text-[#0071e3]">Точный расчёт стоимости СИП-дома</span>
            </div>
            <h1 className={`text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-3 ${tp}`}>
              Расширенный <span className="bg-gradient-to-r from-[#0071e3] to-[#00c7ff] bg-clip-text text-transparent">калькулятор</span>
            </h1>
            <p className={`text-base ${ts} max-w-xl mx-auto`}>
              Настройте все параметры дома и получите детальную смету с расчётом панелей. Более 50 параметров.
            </p>
          </div>
          {/* Quick stats */}
          <div className="grid grid-cols-4 gap-3 mt-8 max-w-2xl mx-auto">
            {[
              { icon: <ThermometerSun className="w-4 h-4" />, label: 'Теплее кирпича', value: '7×' },
              { icon: <Clock className="w-4 h-4" />, label: 'Срок сборки', value: '7-21 дн.' },
              { icon: <TrendingDown className="w-4 h-4" />, label: 'Экономия', value: 'до 35%' },
              { icon: <Package className="w-4 h-4" />, label: 'Панелей', value: `${totalPanelCount} шт.` },
            ].map((s, i) => (
              <div key={i} className={`text-center rounded-2xl p-3 ${dark ? 'bg-[#141414] border border-[#1e1e1e]' : 'bg-white/80 border border-gray-100'}`}>
                <div className="text-[#0071e3] flex justify-center mb-1">{s.icon}</div>
                <p className={`text-lg font-bold ${tp}`}>{s.value}</p>
                <p className={`text-[10px] ${ts}`}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== STEP NAVIGATION ===== */}
      <div className={`sticky top-14 z-30 ${dark ? 'bg-[#0a0a0a]/95 border-[#1e1e1e]' : 'bg-[#fbfbfd]/95 border-gray-200'} border-b backdrop-blur-xl`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 py-2 overflow-x-auto scrollbar-hide">
            {steps.map((step, i) => (
              <button
                key={step.id}
                onClick={() => { setActiveStep(i); toggleSection(step.id); document.getElementById(`section-${step.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-all whitespace-nowrap ${
                  activeStep === i
                    ? 'text-white shadow-md'
                    : `${ts} ${dark ? 'hover:bg-white/5' : 'hover:bg-gray-100'}`
                }`}
                style={activeStep === i ? { backgroundColor: accent } : {}}
              >
                {step.icon}
                <span className="hidden sm:inline">{step.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ===== MAIN CONTENT ===== */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {/* LEFT: Configuration */}
          <div className="lg:col-span-2 space-y-4">
            {/* House */}
            <div id="section-house">
              <CalcSection title="Параметры дома" icon={<Home className="w-5 h-5" />} isOpen={expandedSections.has('house')} onToggle={() => toggleSection('house')} dark={dark}>
                <div className="space-y-5">
                  <SliderField label="Площадь дома" value={state.area} min={40} max={180} step={5} unit="м²" onChange={(v) => update('area', v)} dark={dark} />
                  <div>
                    <label className={`text-sm font-medium ${ts} block mb-2`}>Высота потолков</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[2.5, 2.7, 3.0].map(h => (
                        <SelectBtn key={h} selected={state.height === h} onClick={() => update('height', h)} dark={dark}>{h} м</SelectBtn>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className={`text-sm font-medium ${ts} block mb-2`}>Форма дома</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {([
                        { v: 'rectangle' as const, l: '▬ Прямоугольный', p: '×1.0' },
                        { v: 'l-shape' as const, l: 'L Г-образный', p: '×1.15' },
                        { v: 'u-shape' as const, l: 'U П-образный', p: '×1.3' },
                        { v: 'custom' as const, l: '◇ Нестандартный', p: '×1.3' },
                      ]).map(s => (
                        <SelectBtn key={s.v} selected={state.shape === s.v} onClick={() => update('shape', s.v)} dark={dark} sub={s.p}>{s.l}</SelectBtn>
                      ))}
                    </div>
                  </div>
                </div>
              </CalcSection>
            </div>

            {/* SIP */}
            <div id="section-sip">
              <CalcSection title="СИП-панели" icon={<Layers className="w-5 h-5" />} isOpen={expandedSections.has('sip')} onToggle={() => toggleSection('sip')} dark={dark}>
                <div className="space-y-5">
                  <div>
                    <label className={`text-sm font-medium ${ts} block mb-2`}>Наружные стены — утеплитель</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['100', '125', '150'] as InsulationType[]).map(t => (
                        <SelectBtn key={t} selected={state.wallThickness === t} onClick={() => update('wallThickness', t)} dark={dark} sub={`R=${t === '100' ? '2.5' : t === '125' ? '3.1' : '3.7'}`}>{t} мм</SelectBtn>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className={`text-sm font-medium ${ts} block mb-2`}>Наружные стены — ОСП</label>
                    <div className="grid grid-cols-2 gap-2">
                      {(['9', '12'] as OspType[]).map(t => (
                        <SelectBtn key={t} selected={state.ospThickness === t} onClick={() => update('ospThickness', t)} dark={dark} sub={t === '9' ? 'Перегородки' : 'Несущие стены'}>ОСП-3 {t} мм</SelectBtn>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className={`text-sm font-medium ${ts} block mb-2`}>Перегородки — утеплитель</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['100', '125', '150'] as InsulationType[]).map(t => (
                        <SelectBtn key={t} selected={state.partitionThickness === t} onClick={() => update('partitionThickness', t)} dark={dark}>{t} мм</SelectBtn>
                      ))}
                    </div>
                  </div>
                  <InfoBox dark={dark} text="Рекомендуем: наружные стены — 150 мм + ОСП 12 мм, перегородки — 100 мм + ОСП 9 мм. Потолок и пол — всегда 150 мм (2500×625)." />

                  {/* PANEL SPECIFICATION BLOCK */}
                  <div className={`rounded-2xl border p-4 ${dark ? 'bg-[#0f0f0f] border-[#1e1e1e]' : 'bg-gradient-to-br from-[#f8f9ff] to-[#f0f4ff] border-blue-100'}`}>
                    <div className="flex items-center gap-2 mb-3">
                      <Package className="w-5 h-5 text-[#0071e3]" />
                      <h4 className={`text-sm font-bold ${tp}`}>Спецификация панелей</h4>
                      <span className={`ml-auto text-xs font-bold px-2 py-0.5 rounded-full ${dark ? 'bg-[#0071e3]/10 text-[#00c7ff]' : 'bg-[#0071e3]/10 text-[#0071e3]'}`}>
                        {totalPanelCount} шт.
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {panels.map((panel, idx) => (
                        <div key={idx} className={`rounded-xl border p-3 bg-gradient-to-br ${panelColorMap[panel.color]}`}>
                          <div className="flex items-start gap-2">
                            <span className="text-lg">{panel.icon}</span>
                            <div className="flex-1 min-w-0">
                              <p className={`text-xs font-bold ${tp}`}>{panel.type}</p>
                              <p className={`text-[10px] ${ts}`}>{panel.size} мм</p>
                              <p className={`text-[10px] ${ts}`}>{panel.thickness} • {panel.osp}</p>
                              <div className="flex items-center gap-3 mt-1.5">
                                <span className={`text-sm font-bold ${panelTextColorMap[panel.color]}`}>{panel.count} шт.</span>
                                <span className={`text-[10px] ${ts}`}>{panel.areaSqm} м²</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    {/* Floor panels note */}
                    {!['screw-piles', 'strip', 'driven-piles'].includes(state.foundationType) && (
                      <div className={`mt-2 rounded-lg p-2 flex items-start gap-2 ${dark ? 'bg-yellow-500/5 border border-yellow-500/10' : 'bg-yellow-50 border border-yellow-200'}`}>
                        <Info className="w-3.5 h-3.5 text-yellow-500 mt-0.5 flex-shrink-0" />
                        <p className={`text-[10px] ${dark ? 'text-yellow-200/60' : 'text-yellow-700'}`}>
                          При фундаменте типа «{state.foundationType === 'slab' ? 'Плита' : 'УШП'}» половые СИП-панели не требуются — пол заливается в плиту.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </CalcSection>
            </div>

            {/* Foundation */}
            <div id="section-foundation">
              <CalcSection title="Фундамент" icon={<Landmark className="w-5 h-5" />} isOpen={expandedSections.has('foundation')} onToggle={() => toggleSection('foundation')} dark={dark}>
                <div className="space-y-2">
                  {([
                    { v: 'screw-piles' as const, l: 'Свайно-винтовой', d: 'Быстро, надёжно, от 1 800 ₽/м². Пол — СИП 2500×625×150', rec: true },
                    { v: 'driven-piles' as const, l: 'Забивные сваи', d: 'Высокая несущая способность, от 2 200 ₽/м². Пол — СИП 2500×625×150', rec: false },
                    { v: 'strip' as const, l: 'Ленточный (МЗЛФ)', d: 'Классический, от 3 500 ₽/м². Пол — СИП 2500×625×150', rec: false },
                    { v: 'slab' as const, l: 'Плитный', d: 'Монолитная плита, от 5 000 ₽/м². Пол в составе плиты', rec: false },
                    { v: 'ushp' as const, l: 'УШП (шведская плита)', d: 'Премиум с тёплым полом, от 7 500 ₽/м². Пол в составе плиты', rec: false },
                  ]).map(f => (
                    <RadioCard key={f.v} selected={state.foundationType === f.v} onClick={() => update('foundationType', f.v)} dark={dark} label={f.l} desc={f.d} rec={f.rec} />
                  ))}
                </div>
              </CalcSection>
            </div>

            {/* Roof */}
            <div id="section-roof">
              <CalcSection title="Кровля" icon={<Home className="w-5 h-5" />} isOpen={expandedSections.has('roof')} onToggle={() => toggleSection('roof')} dark={dark}>
                <div className="space-y-4">
                  <div>
                    <label className={`text-sm font-medium ${ts} block mb-2`}>Тип кровли</label>
                    <div className="grid grid-cols-2 gap-2">
                      {([
                        { v: 'gable' as const, l: '⛺ Двускатная' },
                        { v: 'hip' as const, l: '🏠 Четырёхскатная' },
                        { v: 'flat' as const, l: '▬ Плоская' },
                        { v: 'shed' as const, l: '📐 Односкатная' },
                      ]).map(r => (
                        <SelectBtn key={r.v} selected={state.roofType === r.v} onClick={() => update('roofType', r.v)} dark={dark}>{r.l}</SelectBtn>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className={`text-sm font-medium ${ts} block mb-2`}>Кровельный материал</label>
                    <div className="grid grid-cols-2 gap-2">
                      {([
                        { v: 'metal', l: 'Металлочерепица', p: 'от 2 500 ₽/м²' },
                        { v: 'soft', l: 'Мягкая черепица', p: 'от 3 200 ₽/м²' },
                        { v: 'falts', l: 'Фальцевая', p: 'от 4 500 ₽/м²' },
                        { v: 'composite', l: 'Композитная', p: 'от 5 500 ₽/м²' },
                      ]).map(m => (
                        <SelectBtn key={m.v} selected={state.roofMaterial === m.v} onClick={() => update('roofMaterial', m.v)} dark={dark} sub={m.p}>{m.l}</SelectBtn>
                      ))}
                    </div>
                  </div>
                </div>
              </CalcSection>
            </div>

            {/* Facade */}
            <div id="section-facade">
              <CalcSection title="Фасад" icon={<PaintBucket className="w-5 h-5" />} isOpen={expandedSections.has('facade')} onToggle={() => toggleSection('facade')} dark={dark}>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {([
                    { v: 'vinyl-siding' as const, l: 'Виниловый сайдинг', p: '600 ₽/м²' },
                    { v: 'imitation-wood' as const, l: 'Имитация бруса', p: '900 ₽/м²' },
                    { v: 'fiber-cement' as const, l: 'Фиброцемент', p: '1 200 ₽/м²' },
                    { v: 'plaster' as const, l: 'Штукатурка', p: '1 500 ₽/м²' },
                    { v: 'clinker' as const, l: 'Клинкер', p: '2 000 ₽/м²' },
                    { v: 'composite' as const, l: 'Композит', p: '2 500 ₽/м²' },
                  ]).map(f => (
                    <SelectBtn key={f.v} selected={state.facadeType === f.v} onClick={() => update('facadeType', f.v)} dark={dark} sub={f.p}>{f.l}</SelectBtn>
                  ))}
                </div>
              </CalcSection>
            </div>

            {/* Engineering */}
            <div id="section-engineering">
              <CalcSection title="Инженерные системы" icon={<Wrench className="w-5 h-5" />} isOpen={expandedSections.has('engineering')} onToggle={() => toggleSection('engineering')} dark={dark}>
                <div className="space-y-3">
                  <Toggle label="Электрика" checked={state.electrical} onToggle={(v) => update('electrical', v)} dark={dark} price={`${fp(state.area * PRICES.engineering.electrical)} ₽`} />
                  <Toggle label="Водоснабжение и канализация" checked={state.plumbing} onToggle={(v) => update('plumbing', v)} dark={dark} price={`${fp(state.area * PRICES.engineering.plumbing)} ₽`} />
                  <Toggle label="Отопление" checked={state.heating} onToggle={(v) => update('heating', v)} dark={dark} price={`${fp(state.area * PRICES.engineering.heating[state.heatingType])} ₽`} />
                  {state.heating && (
                    <div className="ml-8 grid grid-cols-2 gap-2">
                      {[{ v: 'electric', l: 'Электрическое' }, { v: 'gas', l: 'Газовое' }, { v: 'heat-pump', l: 'Тепловой насос' }, { v: 'floor', l: 'Тёплый пол' }].map(h => (
                        <SelectBtn key={h.v} selected={state.heatingType === h.v} onClick={() => update('heatingType', h.v)} dark={dark} small>{h.l}</SelectBtn>
                      ))}
                    </div>
                  )}
                  <Toggle label="Вентиляция" checked={state.ventilation} onToggle={(v) => update('ventilation', v)} dark={dark} price={`${fp(state.area * PRICES.engineering.ventilation[state.ventilationType])} ₽`} />
                  {state.ventilation && (
                    <div className="ml-8 grid grid-cols-3 gap-2">
                      {[{ v: 'natural', l: 'Естественная' }, { v: 'forced', l: 'Приточно-вытяжная' }, { v: 'recuperation', l: 'С рекуперацией' }].map(v => (
                        <SelectBtn key={v.v} selected={state.ventilationType === v.v} onClick={() => update('ventilationType', v.v)} dark={dark} small>{v.l}</SelectBtn>
                      ))}
                    </div>
                  )}
                  <Toggle label="Кондиционирование" checked={state.conditioning} onToggle={(v) => update('conditioning', v)} dark={dark} price={`${fp(state.area * PRICES.engineering.conditioning)} ₽`} />
                </div>
              </CalcSection>
            </div>

            {/* Windows */}
            <div id="section-windows">
              <CalcSection title="Окна и двери" icon={<Ruler className="w-5 h-5" />} isOpen={expandedSections.has('windows')} onToggle={() => toggleSection('windows')} dark={dark}>
                <div className="space-y-4">
                  <SliderField label="Количество окон" value={state.windowCount} min={2} max={20} step={1} unit="шт." onChange={(v) => update('windowCount', v)} dark={dark} />
                  <div>
                    <label className={`text-sm font-medium ${ts} block mb-2`}>Тип окон</label>
                    <div className="grid grid-cols-2 gap-2">
                      {[{ v: 'single', l: 'Однокамерные', p: '8 000 ₽' }, { v: 'double', l: 'Двухкамерные', p: '12 000 ₽' }, { v: 'triple', l: 'Трёхкамерные', p: '18 000 ₽' }, { v: 'panoramic', l: 'Панорамные', p: '35 000 ₽' }].map(w => (
                        <SelectBtn key={w.v} selected={state.windowType === w.v} onClick={() => update('windowType', w.v)} dark={dark} sub={`${w.p}/шт`}>{w.l}</SelectBtn>
                      ))}
                    </div>
                  </div>
                  <SliderField label="Межкомнатные двери" value={state.doorCount} min={1} max={12} step={1} unit="шт." onChange={(v) => update('doorCount', v)} dark={dark} />
                  <Toggle label="Входная металлическая дверь" checked={state.entranceDoor} onToggle={(v) => update('entranceDoor', v)} dark={dark} price="25 000 ₽" />
                </div>
              </CalcSection>
            </div>

            {/* Finish */}
            <div id="section-finish">
              <CalcSection title="Отделка и дизайн" icon={<Palette className="w-5 h-5" />} isOpen={expandedSections.has('finish')} onToggle={() => toggleSection('finish')} dark={dark}>
                <div className="space-y-3">
                  {([
                    { v: 'none' as const, l: 'Без отделки', d: 'Только конструкция' },
                    { v: 'rough' as const, l: 'Черновая', d: 'Стяжка, выравнивание' },
                    { v: 'finish' as const, l: 'Чистовая', d: 'Покраска, ламинат, плитка' },
                    { v: 'premium' as const, l: 'Премиум', d: 'Авторский дизайн' },
                  ]).map(f => (
                    <RadioCard key={f.v} selected={state.finishLevel === f.v} onClick={() => update('finishLevel', f.v)} dark={dark} label={f.l} desc={f.d} />
                  ))}
                  <Toggle label="Дизайн-проект с 3D-визуализацией" checked={state.designProject} onToggle={(v) => update('designProject', v)} dark={dark} price={`${fp(state.area * PRICES.additional.designProject)} ₽`} />
                </div>
              </CalcSection>
            </div>

            {/* Additional */}
            <div id="section-additional">
              <CalcSection title="Дополнительно" icon={<Zap className="w-5 h-5" />} isOpen={expandedSections.has('additional')} onToggle={() => toggleSection('additional')} dark={dark}>
                <div className="space-y-3">
                  <Toggle label="Терраса" checked={state.terrace} onToggle={(v) => update('terrace', v)} dark={dark} price={state.terrace ? `${fp(state.terraceArea * PRICES.additional.terrace)} ₽` : ''} />
                  {state.terrace && <div className="ml-8"><SliderField label="Площадь" value={state.terraceArea} min={5} max={40} step={1} unit="м²" onChange={(v) => update('terraceArea', v)} dark={dark} /></div>}
                  <Toggle label="Гараж" checked={state.garage} onToggle={(v) => update('garage', v)} dark={dark} price={state.garage ? `${fp(state.garageArea * PRICES.additional.garage)} ₽` : ''} />
                  {state.garage && <div className="ml-8"><SliderField label="Площадь" value={state.garageArea} min={15} max={50} step={1} unit="м²" onChange={(v) => update('garageArea', v)} dark={dark} /></div>}
                  <Toggle label="Умный дом" checked={state.smartHome} onToggle={(v) => update('smartHome', v)} dark={dark} price={`${fp(state.area * PRICES.additional.smartHome)} ₽`} />
                </div>
              </CalcSection>
            </div>
          </div>

          {/* RIGHT: SUMMARY STICKY */}
          <div className="lg:col-span-1">
            <div className="sticky top-28">
              {submitted ? (
                <div className={`rounded-3xl border ${cardBg} p-8 text-center`}>
                  <div className="w-20 h-20 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-10 h-10 text-green-500" />
                  </div>
                  <h3 className={`text-xl font-bold mb-2 ${tp}`}>Заявка отправлена!</h3>
                  <p className={`text-sm ${ts} mb-1`}>Расчёт: <span className="font-bold text-[#00c7ff] text-xl">{fp(costs.total)} ₽</span></p>
                  <p className={`text-xs ${ts} mb-4`}>Мы свяжемся в течение 15 минут</p>
                  <div className="flex gap-2 justify-center mb-4">
                    <button onClick={onDownloadPDF} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0071e3] text-white text-xs font-medium hover:bg-[#0077ED] transition-colors">
                      <Download className="w-3.5 h-3.5" /> Скачать PDF
                    </button>
                    <button onClick={onShare} className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium ${dark ? 'bg-white/5 text-white/70' : 'bg-gray-100 text-[#1d1d1f]'}`}>
                      <Share2 className="w-3.5 h-3.5" /> Поделиться
                    </button>
                  </div>
                  <button onClick={() => setSubmitted(false)} className="text-sm text-[#0071e3] hover:underline">Изменить расчёт</button>
                </div>
              ) : (
                <div className={`rounded-3xl border overflow-hidden ${dark ? 'bg-[#0f0f0f] border-[#1e1e1e]' : 'bg-white border-gray-100'} shadow-2xl ${dark ? 'shadow-[#0071e3]/5' : 'shadow-black/5'}`}>
                  {/* Price display */}
                  <div className={`p-6 ${dark ? 'bg-gradient-to-br from-[#0a0a0a] to-[#141414]' : 'bg-gradient-to-br from-[#1d1d1f] to-[#2d2d2f]'} text-white relative overflow-hidden`}>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#0071e3]/10 rounded-full blur-3xl" />
                    <div className="relative">
                      <p className="text-xs text-white/40 mb-1 flex items-center gap-1"><Calculator className="w-3 h-3" /> Предварительная стоимость</p>
                      <p className="text-4xl font-bold bg-gradient-to-r from-[#00c7ff] to-[#0071e3] bg-clip-text text-transparent mb-1">{fp(costs.total)} ₽</p>
                      <p className="text-xs text-white/40">{fp(costs.pricePerM2)} ₽/м² • {state.area} м²</p>
                      <div className="flex flex-wrap gap-2 mt-3">
                        <span className="inline-flex items-center gap-1 bg-white/[0.08] rounded-lg px-2 py-1 text-[10px] text-white/60">
                          <ThermometerSun className="w-3 h-3" /> СИП {state.wallThickness}мм
                        </span>
                        <span className="inline-flex items-center gap-1 bg-white/[0.08] rounded-lg px-2 py-1 text-[10px] text-white/60">
                          <Shield className="w-3 h-3" /> ОСП {state.ospThickness}мм
                        </span>
                        <span className="inline-flex items-center gap-1 bg-white/[0.08] rounded-lg px-2 py-1 text-[10px] text-white/60">
                          <Package className="w-3 h-3" /> {totalPanelCount} панелей
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Savings banner */}
                  <div className={`px-4 py-3 ${dark ? 'bg-green-500/5 border-y border-green-500/10' : 'bg-green-50 border-y border-green-100'} flex items-center gap-2`}>
                    <TrendingDown className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-green-600">Экономия vs кирпич: {fp(costs.savings)} ₽</p>
                      <p className={`text-[10px] ${dark ? 'text-green-500/50' : 'text-green-600/60'}`}>Кирпичный дом: ~{fp(costs.brickTotal)} ₽</p>
                    </div>
                  </div>

                  {/* Panel summary */}
                  <div className={`px-4 py-3 ${dark ? 'border-b border-[#1e1e1e]' : 'border-b border-gray-100'}`}>
                    <p className={`text-[10px] font-semibold ${ts} mb-2 flex items-center gap-1`}><Package className="w-3 h-3" /> ПАНЕЛИ В СОСТАВЕ:</p>
                    <div className="space-y-1">
                      {panels.map((panel, idx) => (
                        <div key={idx} className="flex justify-between items-center">
                          <span className={`text-[10px] ${ts} flex items-center gap-1`}>
                            <span>{panel.icon}</span> {panel.type}
                          </span>
                          <span className={`text-[10px] font-medium ${panelTextColorMap[panel.color]}`}>
                            {panel.count} шт. ({panel.size})
                          </span>
                        </div>
                      ))}
                      <div className={`flex justify-between items-center pt-1 border-t ${dark ? 'border-[#1e1e1e]' : 'border-gray-100'}`}>
                        <span className={`text-[10px] font-bold ${tp}`}>📦 Всего панелей</span>
                        <span className="text-[10px] font-bold text-[#0071e3]">{totalPanelCount} шт.</span>
                      </div>
                    </div>
                  </div>

                  {/* Breakdown */}
                  <div className="p-4 space-y-1.5 text-sm">
                    <CostLine label="Домокомплект СИП" value={costs.sipTotal} fp={fp} dark={dark} />
                    <CostLine label="Фундамент" value={costs.foundation} fp={fp} dark={dark} />
                    <CostLine label="Монтаж" value={costs.assemblyCost} fp={fp} dark={dark} />
                    <CostLine label="Кровля" value={costs.roofCost} fp={fp} dark={dark} />
                    <CostLine label="Фасад" value={costs.facadeCost} fp={fp} dark={dark} />
                    {costs.engineeringCost > 0 && <CostLine label="Инженерия" value={costs.engineeringCost} fp={fp} dark={dark} />}
                    {(costs.windowsCost + costs.doorsCost) > 0 && <CostLine label="Окна и двери" value={costs.windowsCost + costs.doorsCost} fp={fp} dark={dark} />}
                    {costs.finishCost > 0 && <CostLine label="Отделка" value={costs.finishCost} fp={fp} dark={dark} />}
                    {costs.additionalCost > 0 && <CostLine label="Дополнительно" value={costs.additionalCost} fp={fp} dark={dark} />}
                    <div className={`flex justify-between pt-2 mt-2 border-t ${dark ? 'border-[#2a2a2a]' : 'border-gray-200'}`}>
                      <span className={`font-bold ${tp}`}>Итого</span>
                      <span className="font-bold text-[#0071e3] text-lg">{fp(costs.total)} ₽</span>
                    </div>
                  </div>

                  {/* Actions — PDF & SHARE */}
                  <div className="px-4 flex gap-2 mb-3">
                    <button
                      onClick={onDownloadPDF}
                      disabled={pdfGenerating}
                      className={`flex-1 p-2.5 rounded-xl flex items-center justify-center gap-1.5 text-xs font-medium transition-all ${
                        pdfGenerating
                          ? 'bg-[#0071e3]/20 text-[#0071e3] cursor-wait'
                          : dark
                            ? 'bg-white/5 text-white/50 hover:bg-[#0071e3]/20 hover:text-[#0071e3] active:scale-95'
                            : 'bg-gray-100 text-[#86868b] hover:bg-[#0071e3]/10 hover:text-[#0071e3] active:scale-95'
                      }`}
                    >
                      {pdfGenerating ? (
                        <>
                          <div className="w-3.5 h-3.5 border-2 border-[#0071e3]/30 border-t-[#0071e3] rounded-full animate-spin" />
                          Генерация...
                        </>
                      ) : (
                        <>
                          <Download className="w-3.5 h-3.5" /> Скачать PDF
                        </>
                      )}
                    </button>
                    <button
                      onClick={onShare}
                      className={`flex-1 p-2.5 rounded-xl flex items-center justify-center gap-1.5 text-xs font-medium transition-all active:scale-95 ${
                        shareStatus === 'copied'
                          ? 'bg-green-500/20 text-green-500'
                          : dark
                            ? 'bg-white/5 text-white/50 hover:bg-white/10'
                            : 'bg-gray-100 text-[#86868b] hover:bg-gray-200'
                      }`}
                    >
                      {shareStatus === 'copied' ? (
                        <>
                          <Check className="w-3.5 h-3.5" /> Скопировано!
                        </>
                      ) : shareStatus === 'shared' ? (
                        <>
                          <Check className="w-3.5 h-3.5" /> Отправлено!
                        </>
                      ) : (
                        <>
                          <Share2 className="w-3.5 h-3.5" /> Поделиться
                        </>
                      )}
                    </button>
                  </div>

                  {/* Copy link */}
                  <div className="px-4 mb-3">
                    <button
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(window.location.href);
                          setShareStatus('copied');
                          setTimeout(() => setShareStatus('idle'), 2500);
                        } catch { /* noop */ }
                      }}
                      className={`w-full p-2 rounded-xl flex items-center justify-center gap-1.5 text-[10px] font-medium ${
                        dark ? 'bg-white/[0.03] text-white/30 hover:bg-white/5' : 'bg-gray-50 text-[#86868b] hover:bg-gray-100'
                      } transition-colors`}
                    >
                      <Copy className="w-3 h-3" /> Скопировать ссылку на расчёт
                    </button>
                  </div>

                  {/* Contact form */}
                  <form onSubmit={handleSubmit} className="p-4 pt-0 space-y-3">
                    <p className={`text-xs font-semibold ${tp}`}>Получить точный расчёт:</p>
                    <input type="text" placeholder="Ваше имя" value={state.name} onChange={(e) => update('name', e.target.value)} required className={`w-full px-4 py-3 rounded-xl border text-sm ${inputBg} focus:outline-none focus:border-[#0071e3] focus:ring-1 focus:ring-[#0071e3]/30 transition-all`} />
                    <input type="tel" placeholder="+7 (___) ___-__-__" value={state.phone} onChange={(e) => update('phone', e.target.value)} required className={`w-full px-4 py-3 rounded-xl border text-sm ${inputBg} focus:outline-none focus:border-[#0071e3] focus:ring-1 focus:ring-[#0071e3]/30 transition-all`} />
                    <button type="submit" className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#0071e3] to-[#0060c0] text-white rounded-xl py-3.5 text-sm font-semibold hover:from-[#0077ED] hover:to-[#0071e3] transition-all shadow-lg shadow-[#0071e3]/25 animate-pulse-glow">
                      <Send className="w-4 h-4" /> Получить точный расчёт
                    </button>
                    <a href="tel:+79991234567" className={`w-full inline-flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-medium ${dark ? 'bg-white/5 text-white/70 hover:bg-white/10' : 'bg-gray-100 text-[#1d1d1f] hover:bg-gray-200'} transition-colors`}>
                      <Phone className="w-4 h-4" /> +7 (999) 123-45-67
                    </a>
                    <p className={`text-center text-[10px] ${ts}`}>* Окончательная стоимость после осмотра участка</p>
                  </form>

                  {/* Trust badges */}
                  <div className={`px-4 py-3 border-t ${dark ? 'border-[#1e1e1e]' : 'border-gray-100'}`}>
                    <div className="flex flex-wrap justify-center gap-3">
                      {[
                        { i: <Shield className="w-3 h-3" />, l: 'Гарантия 25 лет' },
                        { i: <Award className="w-3 h-3" />, l: 'Фикс. цена' },
                        { i: <Star className="w-3 h-3" />, l: '150+ домов' },
                      ].map((b, i) => (
                        <span key={i} className={`inline-flex items-center gap-1 text-[9px] ${ts}`}>{b.i} {b.l}</span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* CTA Banner */}
      <section className={`py-12 ${dark ? 'bg-[#0a0a0a]' : 'bg-[#fbfbfd]'}`}>
        <div className="mx-auto max-w-3xl px-4 text-center">
          <div className={`rounded-3xl overflow-hidden ${dark ? 'bg-gradient-to-br from-[#0071e3]/20 to-[#00c7ff]/10 border border-[#0071e3]/20' : 'bg-gradient-to-br from-[#0071e3] to-[#00c7ff]'} p-8 lg:p-12`}>
            <h2 className="text-2xl lg:text-3xl font-bold mb-3 text-white">Готовы начать строительство?</h2>
            <p className={`text-sm mb-6 ${dark ? 'text-white/60' : 'text-white/80'}`}>Получите бесплатную консультацию, 3D-визуализацию и план строительства за 24 часа</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="tel:+79991234567" className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold bg-white text-[#0071e3] hover:bg-white/90 transition-colors shadow-xl">
                <Phone className="w-4 h-4" /> Позвонить
              </a>
              <button onClick={onBack} className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold ${dark ? 'bg-white/10 text-white border border-white/20' : 'bg-white/20 text-white border border-white/30'} hover:bg-white/20 transition-colors`}>
                На главную <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-6 border-t ${dark ? 'border-[#1e1e1e] bg-[#0a0a0a]' : 'border-gray-200 bg-[#fbfbfd]'}`}>
        <div className="mx-auto max-w-7xl px-4 text-center">
          <button onClick={onBack} className={`inline-flex items-center gap-2 text-sm ${ts} hover:text-[#0071e3] transition-colors`}>
            <ArrowLeft className="w-4 h-4" /> Вернуться на главную
          </button>
          <p className={`text-xs ${ts} mt-3`}>© 2025 ООО «Ямастер». Строим. Надёжно. Навсегда.</p>
        </div>
      </footer>
    </div>
  );
}

/* ===== SUB-COMPONENTS ===== */

function CalcSection({ title, icon, isOpen, onToggle, dark, children }: {
  title: string; icon: React.ReactNode; isOpen: boolean; onToggle: () => void; dark: boolean; children: React.ReactNode;
}) {
  return (
    <div className={`rounded-2xl lg:rounded-3xl border overflow-hidden transition-all ${dark ? 'bg-[#141414] border-[#1e1e1e]' : 'bg-white border-gray-100'}`}>
      <button onClick={onToggle} className={`w-full flex items-center justify-between p-4 lg:p-5 ${dark ? 'hover:bg-white/[0.02]' : 'hover:bg-black/[0.02]'} transition-colors`}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-xl bg-gradient-to-br from-[#0071e3] to-[#00c7ff] flex items-center justify-center text-white shadow-md shadow-[#0071e3]/20">{icon}</div>
          <span className={`font-bold text-sm lg:text-base ${dark ? 'text-white' : 'text-[#1d1d1f]'}`}>{title}</span>
        </div>
        {isOpen ? <ChevronUp className="w-5 h-5 text-[#86868b]" /> : <ChevronDown className="w-5 h-5 text-[#86868b]" />}
      </button>
      {isOpen && <div className="px-4 lg:px-5 pb-4 lg:pb-5">{children}</div>}
    </div>
  );
}

function SelectBtn({ selected, onClick, dark, children, sub, small }: {
  selected: boolean; onClick: () => void; dark: boolean; children: React.ReactNode; sub?: string; small?: boolean;
}) {
  return (
    <button onClick={onClick} className={`${small ? 'py-2 text-[11px]' : 'py-2.5 text-xs'} px-2 rounded-xl font-medium transition-all text-center ${
      selected
        ? 'bg-[#0071e3] text-white shadow-lg shadow-[#0071e3]/25'
        : dark ? 'bg-[#1a1a1a] text-white/70 border border-[#2a2a2a] hover:border-[#0071e3]/30' : 'bg-[#f5f5f7] text-[#1d1d1f] border border-gray-200 hover:border-[#0071e3]/30'
    }`}>
      <span className="block">{children}</span>
      {sub && <span className={`block text-[9px] mt-0.5 ${selected ? 'text-white/70' : dark ? 'text-white/30' : 'text-[#86868b]'}`}>{sub}</span>}
    </button>
  );
}

function RadioCard({ selected, onClick, dark, label, desc, rec }: {
  selected: boolean; onClick: () => void; dark: boolean; label: string; desc: string; rec?: boolean;
}) {
  return (
    <button onClick={onClick} className={`w-full flex items-center gap-3 p-3.5 rounded-xl text-left transition-all ${
      selected ? 'bg-[#0071e3]/[0.08] border-2 border-[#0071e3]/30' : dark ? 'bg-[#1a1a1a] border border-[#2a2a2a] hover:border-[#0071e3]/20' : 'bg-[#f5f5f7] border border-transparent hover:border-gray-200'
    }`}>
      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${selected ? 'border-[#0071e3]' : dark ? 'border-[#3a3a3a]' : 'border-gray-300'}`}>
        {selected && <div className="w-2.5 h-2.5 rounded-full bg-[#0071e3]" />}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className={`text-sm font-medium ${dark ? 'text-white' : 'text-[#1d1d1f]'}`}>{label}</span>
          {rec && <span className="text-[9px] font-semibold text-[#0071e3] bg-[#0071e3]/10 px-2 py-0.5 rounded-full">Рекомендуем</span>}
        </div>
        <span className={`text-xs ${dark ? 'text-white/40' : 'text-[#86868b]'}`}>{desc}</span>
      </div>
    </button>
  );
}

function Toggle({ label, checked, onToggle, dark, price }: {
  label: string; checked: boolean; onToggle: (v: boolean) => void; dark: boolean; price?: string;
}) {
  return (
    <div
      className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${
        checked ? 'bg-[#0071e3]/[0.08] border border-[#0071e3]/20' : dark ? 'bg-[#1a1a1a] border border-[#2a2a2a]' : 'bg-[#f5f5f7] border border-transparent hover:border-gray-200'
      }`}
      onClick={() => onToggle(!checked)}
    >
      <div className="flex items-center gap-3">
        <div className={`relative w-10 h-5 rounded-full transition-colors ${checked ? 'bg-[#0071e3]' : dark ? 'bg-[#3a3a3a]' : 'bg-gray-300'}`}>
          <div className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-5' : 'translate-x-0'}`} />
        </div>
        <span className={`text-sm font-medium ${dark ? 'text-white' : 'text-[#1d1d1f]'}`}>{label}</span>
      </div>
      {price && <span className={`text-xs ${dark ? 'text-white/40' : 'text-[#86868b]'}`}>{price}</span>}
    </div>
  );
}

function SliderField({ label, value, min, max, step, unit, onChange: handleChange, dark }: {
  label: string; value: number; min: number; max: number; step: number; unit: string; onChange: (v: number) => void; dark: boolean;
}) {
  const ts2 = dark ? 'text-[#6e6e73]' : 'text-[#86868b]';
  return (
    <div>
      <div className="flex justify-between mb-2">
        <label className={`text-sm font-medium ${ts2}`}>{label}</label>
        <span className="text-sm font-bold text-[#0071e3]">{value} {unit}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => handleChange(Number(e.target.value))} className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer accent-[#0071e3]" />
      <div className={`flex justify-between text-xs ${ts2} mt-1`}><span>{min} {unit}</span><span>{max} {unit}</span></div>
    </div>
  );
}

function InfoBox({ dark, text }: { dark: boolean; text: string }) {
  return (
    <div className={`rounded-xl p-3 flex items-start gap-2 ${dark ? 'bg-[#0071e3]/5 border border-[#0071e3]/10' : 'bg-[#0071e3]/5 border border-[#0071e3]/10'}`}>
      <Info className="w-4 h-4 text-[#0071e3] mt-0.5 flex-shrink-0" />
      <p className={`text-xs ${dark ? 'text-white/50' : 'text-[#1d1d1f]/60'}`}>{text}</p>
    </div>
  );
}

function CostLine({ label, value, fp, dark }: { label: string; value: number; fp: (n: number) => string; dark: boolean }) {
  return (
    <div className={`flex justify-between py-1.5 border-b ${dark ? 'border-[#1e1e1e]' : 'border-gray-50'}`}>
      <span className={dark ? 'text-white/40' : 'text-[#86868b]'}>{label}</span>
      <span className={`font-medium ${dark ? 'text-white/80' : 'text-[#1d1d1f]'}`}>{fp(value)} ₽</span>
    </div>
  );
}
