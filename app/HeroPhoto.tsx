 'use client';

import { useEffect, useState } from 'react';
import { api, safeUrl } from './db';

export default function HeroPhoto() {
  const [photo, setPhoto] = useState('');
  const [title, setTitle] = useState('');

  useEffect(() => {
    api('/rest/v1/cases?published=eq.true&select=title,image_url,image_urls&order=created_at.desc')
      .then(rows => {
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
      })
      .catch(console.error);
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
