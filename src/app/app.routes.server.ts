import { RenderMode, ServerRoute } from '@angular/ssr';
import { SERVICES } from './core/data/services.data';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'services/:slug',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return SERVICES.map((service) => ({ slug: service.slug }));
    },
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
