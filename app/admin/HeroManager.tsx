
'use client';

import { useEffect, useState } from 'react';
import { api, base, safeUrl } from '../db';

type Photo = {
  id: string;
  title: string;
  image_url: string;
};

export default function HeroManager({ token }: { token: string }) {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [active, setActive] = useState('');
  const [title, setTitle] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(false);
  const [msg, setMsg] = useState('');
  const [inputKey, setInputKey] = useState(0);

  async function load() {
    const [rows, settings] = await Promise.all([
      api('/rest/v1/hero_photos?order=created_at.desc', token),
      api('/rest/v1/hero_settings?id=eq.1', token)
    ]);
    setPhotos(rows);
    setActive(settings[0]?.photo_id || '');
    setReady(true);
  }

  useEffect(() => {
    setReady(false);
    load().catch(e => setMsg(String(e)));
  }, [token]);

  async function upload() {
    if (!file || busy || !ready) return;
    if (photos.length >= 30) {
      setMsg('최대 30장까지 등록 가능합니다.');
      return;
    }

    setBusy(true);
    setMsg('사진 업로드 중...');

    try {
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type))
        throw Error('JPG, PNG, WebP만 지원합니다.');

      const img = await createImageBitmap(file);
      const scale = Math.min(1, 1600 / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));

      const ctx = canvas.getContext('2d');
      if (!ctx) throw Error('사진 처리 실패');

      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      img.close();

      const blob = await new Promise<Blob>((resolve, reject) =>
        canvas.toBlob(
          b => b ? resolve(b) : reject(Error('압축 실패')),
          'image/jpeg', 0.82
        )
      );

      if (blob.size > 6291456)
        throw Error('사진 용량 초과');

      const path = 'hero-photos/' + crypto.randomUUID() + '.jpg';

      const headers = {
        apikey: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || '',
        Authorization: 'Bearer ' + token
      };

      const res = await fetch(base + '/storage/v1/object/' + path, {
        method: 'POST',
        headers: { ...headers, 'Content-Type': 'image/jpeg' },
        body: blob
      });

      if (!res.ok) throw Error('업로드 실패 ' + res.status);

      try {
        await api('/rest/v1/hero_photos', token, 'POST', {
          title: title.trim() || 'GSM 자동화세차기',
          image_url: base + '/storage/v1/object/public/' + path
        });
      } catch (e) {
        await fetch(base + '/storage/v1/object/' + path, {
          method: 'DELETE', headers
        }).catch(() => {});
        throw e;
      }

      setTitle('');
      setFile(null);
      setInputKey(k => k + 1);
      await load();
      setMsg('사진 등록 완료. 대표사진 지정 버튼을 눌러주세요.');
    } catch (e) {
      setMsg(String(e));
    } finally {
      setBusy(false);
    }
  }

  async function selectPhoto(id: string) {
    setBusy(true);
    try {
      const rows = await api(
        '/rest/v1/hero_settings?id=eq.1',
        token, 'PATCH', { photo_id: id }
      );
      if (!rows?.length) throw Error('대표사진 변경 실패');
      await load();
      setMsg('메인 대표사진 지정 완료');
    } catch (e) {
      setMsg(String(e));
    } finally {
      setBusy(false);
    }
  }

  async function removePhoto(photo: Photo) {
    if (photo.id === active) {
      setMsg('다른 대표사진을 먼저 지정해주세요.');
      return;
    }

    if (!confirm('사진을 삭제하시겠습니까?')) return;

    setBusy(true);
    try {
      await api('/rest/v1/hero_photos?id=eq.' + photo.id,
        token, 'DELETE');

      const prefix = base + '/storage/v1/object/public/hero-photos/';

      let warning = '';
      if (photo.image_url.startsWith(prefix)) {
        const name = photo.image_url.slice(prefix.length);
        if (/^[a-f0-9-]+\.jpg$/i.test(name)) {
          try {
            const res = await fetch(
              base + '/storage/v1/object/hero-photos/' + name,
              {
                method: 'DELETE',
                headers: {
                  apikey: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || '',
                  Authorization: 'Bearer ' + token
                }
              }
            );
            if (!res.ok) warning = ' (저장소 파일 정리 실패)';
          } catch {
            warning = ' (저장소 파일 정리 실패)';
          }
        }
      }

      await load();
      setMsg('사진 삭제 완료' + warning);
    } catch (e) {
      setMsg(String(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section style={{
      border: '1px solid #ddd',
      borderRadius: 12,
      padding: 20,
      margin: '24px 0'
    }}>
      <h2>메인 사진 관리</h2>
      <p>시공게시판과 별도로 관리하는 대표사진입니다.</p>
      <p>등록 사진: {photos.length} / 30장</p>

      {msg && <p role="status">{msg}</p>}

      <fieldset disabled={busy || !ready}>
        <label>
          사진 제목
          <input
            value={title}
            maxLength={160}
            onChange={e => setTitle(e.target.value)}
          />
        </label>

        <label>
          사진 선택
          <input
            key={inputKey}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={e => setFile(e.target.files?.[0] || null)}
          />
        </label>

        <button
          type="button"
          disabled={!file || photos.length >= 30}
          onClick={upload}
        >
          사진 등록
        </button>
      </fieldset>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))',
        gap: 12,
        marginTop: 20
      }}>
        {photos.map(photo => (
          <article key={photo.id} style={{
            border: photo.id === active
              ? '3px solid #16a34a'
              : '1px solid #ddd',
            borderRadius: 8,
            padding: 10
          }}>
            <img
              src={safeUrl(photo.image_url)}
              alt={photo.title}
              style={{
                width: '100%',
                height: 140,
                objectFit: 'contain'
              }}
            />
            <p>{photo.title}</p>
            <button
              type="button"
              disabled={busy || photo.id === active}
              onClick={() => selectPhoto(photo.id)}
            >
              {photo.id === active
                ? '현재 대표사진'
                : '대표사진 지정'}
            </button>
            <button
              type="button"
              disabled={busy || photo.id === active}
              onClick={() => removePhoto(photo)}
            >
              삭제
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
