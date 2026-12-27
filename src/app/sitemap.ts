import type { MetadataRoute } from 'next';

const BASE_URL = 'https://prodi-si-blush.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/profil', '/kurikulum', '/dosen', '/akreditasi', '/riset-pkm', '/kemahasiswaan', '/layanan'];
  const now = new Date();
  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === '' || route === '/kurikulum' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route === '/kurikulum' || route === '/akreditasi' ? 0.9 : 0.8,
  }));
}
