export const SITE = 'https://tarjetadesellos.com';
export const NOMBRE = 'Tarjeta de Sellos';
export const almendroUrl = (campaign: string) =>
  `https://merchant.almendroapp.com/business/sign_up?utm_source=tarjetadesellos.com&utm_medium=referral&utm_campaign=${campaign}`;

export const NAV = [
  { href: '/#generador', label: 'Generador' },
  { href: '/plantillas/', label: 'Plantillas' },
  { href: '/guias/imprimir-tu-tarjeta-de-sellos/', label: 'Imprimir' },
  { href: '/guias/tarjeta-de-sellos-en-el-celular/', label: 'En el celular' },
];

export const orgLd = {
  '@type': 'Organization',
  '@id': `${SITE}/#org`,
  name: NOMBRE,
  url: `${SITE}/`,
  logo: `${SITE}/icon-512.png`,
};

export const websiteLd = {
  '@type': 'WebSite',
  '@id': `${SITE}/#web`,
  name: NOMBRE,
  url: `${SITE}/`,
  inLanguage: 'es',
  publisher: { '@id': `${SITE}/#org` },
};

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: `${SITE}${it.path}`,
  })),
});
