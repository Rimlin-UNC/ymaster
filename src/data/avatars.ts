// 10 аватарок в стиле OKX/icons8 iOS filled — животные
// Каждая аватарка — инлайновый SVG data URI 100×100

export interface AvatarOption {
  id: string;
  name: string;
  svg: string;
  color: string;
}

const svgWrap = (color: string, inner: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100"><rect width="100" height="100" rx="50" fill="${color}"/>${inner}</svg>`)}`;

export const avatarOptions: AvatarOption[] = [
  {
    id: 'bear',
    name: 'Медведь',
    color: '#8B5E3C',
    svg: svgWrap('#8B5E3C', `
      <circle cx="32" cy="28" r="12" fill="#6B4226"/>
      <circle cx="68" cy="28" r="12" fill="#6B4226"/>
      <circle cx="50" cy="52" r="26" fill="#A0724A"/>
      <circle cx="50" cy="58" r="16" fill="#C4956A"/>
      <ellipse cx="44" cy="48" rx="4" ry="5" fill="#2D1B0E"/>
      <ellipse cx="56" cy="48" rx="4" ry="5" fill="#2D1B0E"/>
      <ellipse cx="50" cy="56" rx="6" ry="4" fill="#2D1B0E"/>
      <path d="M46 64 Q50 69 54 64" stroke="#2D1B0E" stroke-width="2" fill="none" stroke-linecap="round"/>
    `),
  },
  {
    id: 'fox',
    name: 'Лиса',
    color: '#E8652B',
    svg: svgWrap('#E8652B', `
      <polygon points="25,60 50,18 75,60" fill="#F4845F"/>
      <polygon points="20,55 35,25 50,55" fill="white" opacity="0.3"/>
      <polygon points="80,55 65,25 50,55" fill="white" opacity="0.3"/>
      <circle cx="50" cy="55" r="22" fill="#F4845F"/>
      <circle cx="50" cy="62" r="14" fill="white"/>
      <ellipse cx="42" cy="50" rx="3.5" ry="4.5" fill="#1a1a1a"/>
      <ellipse cx="58" cy="50" rx="3.5" ry="4.5" fill="#1a1a1a"/>
      <ellipse cx="50" cy="58" rx="4" ry="3" fill="#1a1a1a"/>
      <path d="M46 64 Q50 68 54 64" stroke="#1a1a1a" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    `),
  },
  {
    id: 'wolf',
    name: 'Волк',
    color: '#5C6B7A',
    svg: svgWrap('#5C6B7A', `
      <polygon points="22,58 40,16 50,40" fill="#7A8B9A"/>
      <polygon points="78,58 60,16 50,40" fill="#7A8B9A"/>
      <circle cx="50" cy="55" r="24" fill="#8899AA"/>
      <circle cx="50" cy="62" r="15" fill="#B0BEC5"/>
      <ellipse cx="42" cy="50" rx="3.5" ry="5" fill="#1a1a1a"/>
      <ellipse cx="58" cy="50" rx="3.5" ry="5" fill="#1a1a1a"/>
      <ellipse cx="50" cy="59" rx="5" ry="3.5" fill="#37474F"/>
      <path d="M44 66 Q50 71 56 66" stroke="#37474F" stroke-width="2" fill="none" stroke-linecap="round"/>
    `),
  },
  {
    id: 'owl',
    name: 'Сова',
    color: '#6B4C8A',
    svg: svgWrap('#6B4C8A', `
      <polygon points="22,45 35,20 42,45" fill="#8B6CA8"/>
      <polygon points="78,45 65,20 58,45" fill="#8B6CA8"/>
      <circle cx="50" cy="55" r="25" fill="#9B7DBF"/>
      <circle cx="39" cy="48" r="11" fill="white"/>
      <circle cx="61" cy="48" r="11" fill="white"/>
      <circle cx="39" cy="48" r="6" fill="#1a1a1a"/>
      <circle cx="61" cy="48" r="6" fill="#1a1a1a"/>
      <circle cx="41" cy="46" r="2" fill="white"/>
      <circle cx="63" cy="46" r="2" fill="white"/>
      <polygon points="46,56 50,62 54,56" fill="#E8A93A"/>
    `),
  },
  {
    id: 'cat',
    name: 'Кот',
    color: '#2D2D2D',
    svg: svgWrap('#2D2D2D', `
      <polygon points="22,52 30,18 44,45" fill="#444"/>
      <polygon points="78,52 70,18 56,45" fill="#444"/>
      <circle cx="50" cy="55" r="24" fill="#3D3D3D"/>
      <circle cx="50" cy="62" r="13" fill="#555"/>
      <ellipse cx="40" cy="48" rx="4" ry="6" fill="#7FFF00"/>
      <ellipse cx="60" cy="48" rx="4" ry="6" fill="#7FFF00"/>
      <ellipse cx="40" cy="48" rx="2" ry="6" fill="#1a1a1a"/>
      <ellipse cx="60" cy="48" rx="2" ry="6" fill="#1a1a1a"/>
      <ellipse cx="50" cy="58" rx="3" ry="2" fill="#FF9CAA"/>
      <line x1="20" y1="55" x2="38" y2="57" stroke="#555" stroke-width="1.5"/>
      <line x1="20" y1="60" x2="38" y2="60" stroke="#555" stroke-width="1.5"/>
      <line x1="62" y1="57" x2="80" y2="55" stroke="#555" stroke-width="1.5"/>
      <line x1="62" y1="60" x2="80" y2="60" stroke="#555" stroke-width="1.5"/>
    `),
  },
  {
    id: 'panda',
    name: 'Панда',
    color: '#E8E8E8',
    svg: svgWrap('#E8E8E8', `
      <circle cx="32" cy="30" r="12" fill="#1a1a1a"/>
      <circle cx="68" cy="30" r="12" fill="#1a1a1a"/>
      <circle cx="50" cy="55" r="26" fill="white"/>
      <ellipse cx="38" cy="48" rx="10" ry="9" fill="#1a1a1a"/>
      <ellipse cx="62" cy="48" rx="10" ry="9" fill="#1a1a1a"/>
      <ellipse cx="38" cy="47" rx="4" ry="5" fill="white"/>
      <ellipse cx="62" cy="47" rx="4" ry="5" fill="white"/>
      <circle cx="38" cy="47" r="2.5" fill="#1a1a1a"/>
      <circle cx="62" cy="47" r="2.5" fill="#1a1a1a"/>
      <ellipse cx="50" cy="58" rx="5" ry="3.5" fill="#1a1a1a"/>
      <path d="M46 64 Q50 68 54 64" stroke="#1a1a1a" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    `),
  },
  {
    id: 'eagle',
    name: 'Орёл',
    color: '#B8860B',
    svg: svgWrap('#B8860B', `
      <ellipse cx="50" cy="50" rx="28" ry="25" fill="#DAA520"/>
      <circle cx="50" cy="48" r="20" fill="#FFF8DC"/>
      <ellipse cx="42" cy="44" rx="4" ry="5" fill="#1a1a1a"/>
      <ellipse cx="58" cy="44" rx="4" ry="5" fill="#1a1a1a"/>
      <path d="M50 30 L44 38 L50 36 L56 38 Z" fill="#DAA520"/>
      <polygon points="44,52 50,64 56,52" fill="#E8852B"/>
      <path d="M42 36 Q36 30 28 32" stroke="#DAA520" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M58 36 Q64 30 72 32" stroke="#DAA520" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    `),
  },
  {
    id: 'rabbit',
    name: 'Кролик',
    color: '#F5C6D0',
    svg: svgWrap('#F5C6D0', `
      <ellipse cx="38" cy="25" rx="8" ry="20" fill="#F8D7E0"/>
      <ellipse cx="38" cy="25" rx="4" ry="15" fill="#FFB6C1"/>
      <ellipse cx="62" cy="25" rx="8" ry="20" fill="#F8D7E0"/>
      <ellipse cx="62" cy="25" rx="4" ry="15" fill="#FFB6C1"/>
      <circle cx="50" cy="58" r="24" fill="#F8D7E0"/>
      <circle cx="50" cy="64" r="14" fill="white"/>
      <ellipse cx="43" cy="53" rx="3.5" ry="4.5" fill="#1a1a1a"/>
      <ellipse cx="57" cy="53" rx="3.5" ry="4.5" fill="#1a1a1a"/>
      <ellipse cx="50" cy="60" rx="3" ry="2.5" fill="#FF9CAA"/>
      <path d="M47 64 Q50 67 53 64" stroke="#1a1a1a" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      <circle cx="38" cy="62" r="5" fill="#FFB6C1" opacity="0.5"/>
      <circle cx="62" cy="62" r="5" fill="#FFB6C1" opacity="0.5"/>
    `),
  },
  {
    id: 'lion',
    name: 'Лев',
    color: '#D4A836',
    svg: svgWrap('#D4A836', `
      <circle cx="50" cy="50" r="32" fill="#C8922A"/>
      <circle cx="50" cy="52" r="22" fill="#E8B93A"/>
      <circle cx="50" cy="58" r="14" fill="#F4D174"/>
      <ellipse cx="43" cy="48" rx="3.5" ry="4.5" fill="#2D1B0E"/>
      <ellipse cx="57" cy="48" rx="3.5" ry="4.5" fill="#2D1B0E"/>
      <ellipse cx="50" cy="56" rx="5" ry="3.5" fill="#2D1B0E"/>
      <path d="M46 62 Q50 67 54 62" stroke="#2D1B0E" stroke-width="2" fill="none" stroke-linecap="round"/>
      <circle cx="30" cy="35" r="6" fill="#C8922A"/>
      <circle cx="70" cy="35" r="6" fill="#C8922A"/>
      <circle cx="25" cy="48" r="5" fill="#C8922A"/>
      <circle cx="75" cy="48" r="5" fill="#C8922A"/>
    `),
  },
  {
    id: 'penguin',
    name: 'Пингвин',
    color: '#1E3A5F',
    svg: svgWrap('#1E3A5F', `
      <ellipse cx="50" cy="55" rx="26" ry="28" fill="#2C3E50"/>
      <ellipse cx="50" cy="60" rx="18" ry="22" fill="white"/>
      <ellipse cx="40" cy="46" rx="5" ry="6" fill="white"/>
      <ellipse cx="60" cy="46" rx="5" ry="6" fill="white"/>
      <circle cx="40" cy="46" r="3" fill="#1a1a1a"/>
      <circle cx="60" cy="46" r="3" fill="#1a1a1a"/>
      <polygon points="46,54 50,60 54,54" fill="#FF8C00"/>
      <path d="M22 50 Q18 65 28 72" stroke="#2C3E50" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M78 50 Q82 65 72 72" stroke="#2C3E50" stroke-width="5" fill="none" stroke-linecap="round"/>
    `),
  },
];

export function getAvatarById(id: string): AvatarOption | undefined {
  return avatarOptions.find(a => a.id === id);
}

export function getAvatarSvg(id: string): string {
  return avatarOptions.find(a => a.id === id)?.svg ?? '';
}
