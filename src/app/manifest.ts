import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Arshan N Girniwale — CS Engineer & AI/ML Enthusiast',
    short_name: 'Arshan',
    description:
      'Portfolio of Arshan N Girniwale — Aspiring Computer Science Engineer with hands-on experience in AI/ML and Data Science.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F0EBE3',
    theme_color: '#F0EBE3',
    orientation: 'portrait-primary',
    icons: [
      {
        src: '/web-app-manifest-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/web-app-manifest-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}
