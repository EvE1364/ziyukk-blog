export const SITE = {
  name: '自言自語',
  author: '風懷',
  description: '隨筆、筆記與雜想',
  tagline: '寫字的地方',
} as const;

export const NAV = [
  { href: '/', label: '首頁', desktopOnly: true },
  { href: '/posts/', label: '文章', desktopOnly: false },
  { href: '/diary/', label: '日記', desktopOnly: false },
  { href: '/tags/', label: '標籤', desktopOnly: false },
  { href: '/about/', label: '關於', desktopOnly: false },
] as const;
