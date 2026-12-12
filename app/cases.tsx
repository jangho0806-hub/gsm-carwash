
'use client';

import { useEffect, useState } from 'react';
import { api, Case, safeUrl } from './db';

type Post = Case & {
  image_urls?: string[];
  created_at?: string;
};

const PAGE_SIZE = 12;

function getImages(post: Post) {
  const urls = [
    ...(post.image_urls || []),
    post.image_url
  ];

  return Array.from(
    new Set(
      urls.map(url => safeUrl(url)).filter(Boolean)
    )
  );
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
    (
      r.title + ' ' +
      (r.description || '') + ' ' +
      (r.location || '')
    ).toLowerCase().includes(q.toLowerCase())
  );

  const totalPages = Math.max(
    1,
    Math.ceil(filtered.length / PAGE_SIZE)
  );

  return (
    <section className="gsm-cases">

      {error && <p role="alert">{error}</p>}
      {loading && <p>시공게시물을 불러오는 중입니다.</p>}

      {selected ? (
        <>
          <button onClick={() => S(null)}>
            ← 목록으로
          </button>

          <h2>{selected.title}</h2>

          <p>
            {selected.category} · {selected.location} ·{' '}
            {selected.created_at?.slice(0, 10)}
          </p>

          <p style={{ whiteSpace: 'pre-wrap' }}>
            {selected.description}
          </p>

          {getImages(selected).map((url, i) => (
            <img
              key={i}
              src={url || ''}
              alt={`${selected.title} 시공사진 ${i + 1}`}
              loading="lazy"
              style={{
                width: '100%',
                maxWidth: 900,
                height: 'auto',
                display: 'block',
                margin: '16px auto',
                borderRadius: 8
              }}
            />
          ))}

          {safeUrl(selected.youtube_url) && (
            <a
              href={safeUrl(selected.youtube_url)}
              target="_blank"
              rel="noreferrer"
            >
              유튜브 영상 보기
            </a>
          )}
        </>
      ) : (
        <>
          <input
            className="case-search"
            aria-label="게시판 검색"
            placeholder="제목, 내용, 지역 검색"
            value={q}
            onChange={e => {
              Q(e.target.value);
              P(0);
            }}
          />

          <p className="case-count">
            전체 {filtered.length}건
          </p>

          <div className="case-gallery">
            {filtered
              .slice(
                page * PAGE_SIZE,
                (page + 1) * PAGE_SIZE
              )
              .map(r => {
                const images = getImages(r);
                const cover = images[0];

                return (
                  <button
                    key={r.id}
                    type="button"
                    className="case-card"
                    onClick={() => S(r)}
                  >
                    <div className="case-photo">
                      {cover ? (
                        <img
                          src={cover}
                          alt={`${r.title} 시공사진`}
                          loading="lazy"
                        />
                      ) : (
                        <span className="case-no-photo">
                          등록된 사진 없음
                        </span>
                      )}

                      {images.length > 1 && (
                        <span className="case-photo-count">
                          사진 {images.length}장
                        </span>
                      )}
                    </div>

                    <div className="case-info">
                      {r.category && (
                        <span className="case-category">
                          {r.category}
                        </span>
                      )}

                      <strong className="case-title">
                        {r.title}
                      </strong>

                      {r.location && (
                        <span className="case-location">
                          {r.location}
                        </span>
                      )}

                      <span className="case-date">
                        {r.created_at?.slice(0, 10)}
                      </span>
                    </div>
                  </button>
                );
              })}
          </div>

          {!loading && !error && !filtered.length && (
            <p>등록된 게시물이 없습니다.</p>
          )}

          {filtered.length > 0 && (
            <div className="case-pagination">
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
          )}
        </>
      )}

      <style jsx>{`
        .case-search {
          width: 100%;
          max-width: 420px;
          padding: 12px 14px;
          box-sizing: border-box;
          border: 1px solid #d5dbe3;
          border-radius: 6px;
          font-size: 14px;
        }

        .case-count {
          font-size: 14px;
          color: #64748b;
          margin: 18px 0 12px;
        }

        .case-gallery {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .case-card {
          display: block;
          width: 100%;
          min-width: 0;
          padding: 0;
          overflow: hidden;
          text-align: left;
          background: #ffffff;
          color: #172b45;
          border: 1px solid #e0e5eb;
          border-radius: 10px;
          cursor: pointer;
          white-space: normal;
          transition: box-shadow 0.2s, transform 0.2s;
        }

        .case-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.10);
        }

        .case-card:focus-visible {
          outline: 2px solid #0079c8;
          outline-offset: 3px;
        }

        .case-photo {
          position: relative;
          aspect-ratio: 4 / 3;
          background: #edf1f5;
          overflow: hidden;
        }

        .case-photo img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .case-no-photo {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100%;
          font-size: 13px;
          color: #64748b;
        }

        .case-photo-count {
          position: absolute;
          right: 8px;
          bottom: 8px;
          background: rgba(0, 0, 0, 0.65);
          color: #ffffff;
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 11px;
        }

        .case-info {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 7px;
          padding: 15px;
        }

        .case-category {
          color: #0079c8;
          font-size: 12px;
          font-weight: 700;
        }

        .case-title {
          display: block;
          width: 100%;
          font-size: 16px;
          font-weight: 700;
          line-height: 1.5;
          overflow-wrap: anywhere;
        }

        .case-location {
          color: #475569;
          font-size: 13px;
        }

        .case-date {
          color: #64748b;
          font-size: 12px;
        }

        .case-pagination {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 16px;
          margin-top: 28px;
        }

        @media (max-width: 768px) {
          .case-gallery {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px;
          }

          .case-info {
            padding: 10px;
            gap: 5px;
          }

          .case-title {
            font-size: 13px;
          }

          .case-location,
          .case-date,
          .case-category {
            font-size: 11px;
          }
        }
      `}</style>
    </section>
  );
}
