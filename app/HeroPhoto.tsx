
'use client';

import { useEffect, useState } from 'react';
import { api, safeUrl } from './db';

export default function HeroPhoto() {
  const [photo, setPhoto] = useState('');
  const [title, setTitle] = useState('');

  useEffect(() => {
    async function load() {
      const settings = await api(
        '/rest/v1/hero_settings?id=eq.1&select=photo_id'
      );

      const id = settings[0]?.photo_id;

      if (id) {
        const rows = await api(
          '/rest/v1/hero_photos?id=eq.' +
          encodeURIComponent(id) +
          '&select=title,image_url'
        );

        const url = safeUrl(rows[0]?.image_url);

        if (url) {
          setPhoto(url);
          setTitle(rows[0].title);
          return;
        }
      }

      // 대표사진을 처음 지정하기 전까지 기존 사진 표시
      const rows = await api(
        '/rest/v1/cases?published=eq.true&select=title,image_url,image_urls&order=created_at.desc'
      );

      for (const row of rows) {
        const urls = [
          ...(row.image_urls || []),
          row.image_url
        ];

        const url = urls.map(safeUrl).find(Boolean);

        if (url) {
          setPhoto(url);
          setTitle(row.title);
          break;
        }
      }
    }

    load().catch(console.error);
  }, []);

  if (!photo) return null;

  return (
    <a href="#projects" style={{display:'block'}}>
      <img
        src={photo}
        alt={title}
        style={{objectFit:'contain'}}
      />
      <p style={{textAlign:'center', margin:'8px 0 0'}}>
        {title} · 시공 사례 보기
      </p>
    </a>
  );
}
