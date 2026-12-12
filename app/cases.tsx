
'use client';

import { useEffect, useState } from 'react';
import { api, Case, safeUrl } from './db';

type Post = Case & {
  image_urls?: string[];
  created_at?: string;
};

const PAGE_SIZE = 12;

function photos(post: Post) {
  return (post.image_urls?.length
    ? post.image_urls
    : [post.image_url])
    .map(safeUrl)
    .filter((url): url is string => Boolean(url));
}

export default function Cases() {
  const [rows, R] = useState<Post[]>([]);
  const [error, E] = useState('');
  const [loading, L] = useState(true);
  const [q, Q] = useState('');
  const [page, P] = useState(0);
  const [selected, S] = useState<Post | null>(null);

  useEffect(() => {
    api('/rest/v1/cases?published=eq.true&order=created_at.desc')
      .then(R)
      .catch(() => E('게시판을 불러오지 못했습니다.'))
      .finally(() => L(false));
  }, []);

  const filtered = rows.filter(r =>
    (r.title + ' ' + (r.description || '') + ' ' +
      (r.location || '') + ' ' + r.category)
      .toLowerCase()
      .includes(q.toLowerCase())
  );

  const totalPages = Math.max(
    1, Math.ceil(filtered.length / PAGE_SIZE)
  );

  return (
    <section className="gsm-cases">
      <style>{`
        .gsm-case-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
        }
        .gsm-case-card {
          display: block;
          width: 100%;
          padding: 0;
          border: 1px solid #ddd;
          border-radius: 10px;
          overflow: hidden;
          background: #fff;
          color: #222;
          text-align: left;
          cursor: pointer;
          transition: box-shadow .2s;
        }
        .gsm-case-card:hover {
          box-shadow: 0 5px 16px #0002;
        }
        .gsm-case-thumb {
          width: 100%;
          aspect-ratio: 4 / 3;
          background: #f0f2f5;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .gsm-case-thumb img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .gsm-case-info {
          padding: 14px;
          overflow-wrap: anywhere;
        }
        .gsm-case-title {
          font-size: 16px;
          font-weight: 700;
          line-height: 1.5;
          margin: 6px 0;
        }
        .gsm-case-date {
          font-size: 12px;
          color: #777;
        }
        .gsm-case-pages {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          margin-top: 24px;
        }
        @media (max-width: 760px) {
          .gsm-case-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px;
          }
          .gsm-case-info {
            padding: 10px;
          }
          .gsm-case-title {
            font-size: 14px;
          }
        }
      `}</style>

      {error && <p role="alert">{error}</p>}

      {selected ? (
        <>
          <button onClick={() => S(null)}>
            ← 목록으로
          </button>

          <h2>{selected.title}</h2>

          <p>
            {selected.category} · {selected.location} ·
            {' '}{selected.created_at?.slice(0, 10)}
          </p>

          <p style={{
            whiteSpace: 'pre-wrap',
            lineHeight: 1.8
          }}>
            {selected.description}
          </p>

          {photos(selected).map((url, i) => (
            <img
              key={i}
              src={url}
              alt={`${selected.title} 시공사진 ${i + 1}`}
              loading="lazy"
              style={{
                display: 'block',
                width: '100%',
                maxWidth: 900,
                height: 'auto',
                margin: '16px auto',
                borderRadius: 8
              }}
            />
          ))}

          {safeUrl(selected.youtube_url) && (
            <p>
              <a
                href={safeUrl(selected.youtube_url)}
                target="_blank"
                rel="noopener noreferrer"
              >
                유튜브 영상 보기
              </a>
            </p>
          )}

          <button onClick={() => S(null)}>
            ← 목록으로
          </button>
        </>
      ) : (
        <>
          <input
            aria-label="게시판 검색"
            placeholder="제목, 내용, 지역 검색"
            value={q}
            onChange={e => {
              Q(e.target.value);
              P(0);
            }}
            style={{
              width: '100%',
              boxSizing: 'border-box',
              padding: 12,
              marginBottom: 12,
              border: '1px solid #ccc',
              borderRadius: 8
            }}
          />

          <p style={{ fontSize: 14 }}>
            전체 {filtered.length}개 게시물
          </p>

          {loading && <p>게시물을 불러오는 중입니다.</p>}

          <div className="gsm-case-grid">
            {filtered
              .slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE)
              .map(r => {
                const photo = photos(r)[0];

                return (
                  <button
                    key={r.id}
                    className="gsm-case-card"
                    onClick={() => S(r)}
                  >
                    <div className="gsm-case-thumb">
                      {photo ? (
                        <img
                          src={photo}
                          alt={r.title}
                          loading="lazy"
                        />
                      ) : (
                        <span style={{ color: '#777' }}>
                          GSM 자동화세차기
                        </span>
                      )}
                    </div>

                    <div className="gsm-case-info">
                      <small style={{ color: '#555' }}>
                        {r.category}
                      </small>

                      <div className="gsm-case-title">
                        {r.title}
                      </div>

                      {r.location && (
                        <div style={{ fontSize: 13 }}>
                          {r.location}
                        </div>
                      )}

                      <div className="gsm-case-date">
                        {r.created_at?.slice(0, 10)}
                      </div>
                    </div>
                  </button>
                );
              })}
          </div>

          {!loading && !error && !filtered.length && (
            <p>등록된 게시물이 없습니다.</p>
          )}

          <div className="gsm-case-pages">
            <button
              disabled={page === 0}
              onClick={() => P(page - 1)}
            >
              이전
            </button>

            <span>{page + 1} / {totalPages}</span>

            <button
              disabled={page + 1 >= totalPages}
              onClick={() => P(page + 1)}
            >
              다음
            </button>
          </div>
        </>
      )}
    </section>
  );
}
