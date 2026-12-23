export const routes = {
  home: { es: '/', en: '/en/' },
  research: { es: '/investigacion/', en: '/en/research/' },
  publications: { es: '/publicaciones/', en: '/en/publications/' },
  talks: { es: '/ponencias/', en: '/en/talks/' },
  teaching: { es: '/docencia/', en: '/en/teaching/' },
  outreach: { es: '/divulgacion/', en: '/en/outreach/' },
  activities: { es: '/comunidad/', en: '/en/community/' },
  cv: { es: '/cv/', en: '/en/cv/' },
  contact: { es: '/contacto/', en: '/en/contact/' },
  // Va al final (aunque en el menú esté antes) porque no lleva foto: así no altera
  // la alternancia izquierda / derecha de las fotos en las demás pestañas.
  blog: { es: '/blog/', en: '/en/blog/' },
} as const;

export type RouteKey = keyof typeof routes;

export function getRouteKeyFromPath(path: string): RouteKey | undefined {
  return (Object.keys(routes) as Array<RouteKey>).find(
    (key) => routes[key].es === path || routes[key].en === path,
  );
}
