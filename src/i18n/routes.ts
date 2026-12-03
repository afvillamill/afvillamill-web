export const routes = {
  home: { es: '/', en: '/en/' },
  research: { es: '/investigacion/', en: '/en/research/' },
  publications: { es: '/publicaciones/', en: '/en/publications/' },
  talks: { es: '/ponencias/', en: '/en/talks/' },
  teaching: { es: '/docencia/', en: '/en/teaching/' },
  activities: { es: '/actividades/', en: '/en/activities/' },
  outreach: { es: '/divulgacion/', en: '/en/outreach/' },
  cv: { es: '/cv/', en: '/en/cv/' },
  contact: { es: '/contacto/', en: '/en/contact/' },
} as const;

export type RouteKey = keyof typeof routes;

export function getRouteKeyFromPath(path: string): RouteKey | undefined {
  return (Object.keys(routes) as Array<RouteKey>).find(
    (key) => routes[key].es === path || routes[key].en === path,
  );
}
