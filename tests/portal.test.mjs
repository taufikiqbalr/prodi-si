import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const base = new URL(process.env.BASE_URL || 'http://localhost:3000');
const courses = JSON.parse(await readFile(new URL('../src/data/courses.json', import.meta.url), 'utf8'));
const codes = new Set(courses.map(course => course.kode));

test('Kurikulum 2024 memuat 53 silabus dan 147 SKS', () => {
  assert.equal(courses.length, 53);
  assert.equal(codes.size, courses.length);
  assert.equal(courses.reduce((sum, course) => sum + course.sksTotal, 0), 147);
  assert.equal(courses.reduce((sum, course) => sum + course.sksPraktikum, 0), 24);
  for (const course of courses) {
    assert.equal(course.sksTeori + course.sksPraktikum, course.sksTotal, course.kode);
    assert.equal(course.mingguan.length, 16, course.kode);
    assert.equal(course.bobot.reduce((sum, w) => sum + w.bobot, 0), 100, course.kode);
  }
});

test('Semua halaman, bagian, dan gambar lokal dapat dijangkau', async () => {
  const routes = ['/', '/profil', '/kurikulum', '/dosen', '/akreditasi', '/riset-pkm', '/kemahasiswaan', '/layanan'];
  const pages = new Map();
  const images = new Set();

  for (const route of routes) {
    const response = await fetch(new URL(route, base));
    assert.equal(response.status, 200, route);
    const html = await response.text();
    assert.equal(html.match(/<h1\b/g)?.length, 1, route);
    assert.match(html, /id="main-content"/, route);
    pages.set(route, html);
  }

  for (const [route, html] of pages) {
    const current = new URL(route, base);
    for (const [, raw] of html.matchAll(/<a\b[^>]*?\bhref="([^"]+)"/g)) {
      const link = new URL(raw.replaceAll('&amp;', '&'), current);
      if (link.origin !== base.origin) continue;
      const target = pages.get(link.pathname);
      assert.ok(target, route + ' → ' + raw);
      if (link.hash) assert.ok(target.includes('id="' + link.hash.slice(1) + '"'), route + ' → ' + raw);
      if (link.searchParams.has('mk')) assert.ok(codes.has(link.searchParams.get('mk')), raw);
    }
    for (const [, src] of html.matchAll(/<img\b[^>]*?\bsrc="(\/images\/[^"]+)"/g)) images.add(src);
  }

  assert.ok(images.size > 0);
  for (const src of images) {
    const response = await fetch(new URL(src, base), { method: 'HEAD' });
    assert.equal(response.status, 200, src);
    assert.match(response.headers.get('content-type') ?? '', /^image\//, src);
  }
});

test('Beranda menghubungkan enam pilihan proyek dengan profil lulusan', async () => {
  const get = async route => (await fetch(new URL(route, base))).text();
  const [home, students] = await Promise.all([get('/'), get('/kemahasiswaan')]);
  assert.equal(home.match(/aria-controls="contoh-proyek"/g)?.length, 6);
  for (let i = 1; i <= 6; i++) assert.ok(students.includes('id="PL-0' + i + '"'));
  assert.match(home, /href="\/kemahasiswaan#PL-02"/);
  assert.match(home, /href="\/kurikulum\?mk=SI211"/);
  const facade = await fetch(new URL('/images/fasad-itts.svg', base));
  assert.equal(facade.status, 200);
  assert.match(facade.headers.get('content-type') ?? '', /^image\/svg\+xml/);
});
