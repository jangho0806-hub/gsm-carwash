
import { cache } from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { api, safeUrl, type Case } from '../../db';

export const dynamic = 'force-dynamic';

type Post = Case & {
  image_urls?: string[];
  created_at?: string;
};

type Props = {
  params: Promise<{ id: string }>;
};

const getPost = cache(async (id: string): Promise<Post | null> => {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) {
    return null;
  }

  const rows = await api(
    `/rest/v1/cases?id=eq.${encodeURIComponent(id)}&published=eq.true&select=*&limit=1`
  );

  return rows?.[0] || null;
});

export async function generateMetadata({
  params
}: Props): Promise<Metadata> {
  const { id } = await params;
  const post = await getPost(id);

  if (!post) {
    return {
      title: '게시물을 찾을 수 없습니다',
      robots: { index: false, follow: false }
    };
  }

  const title = `${post.title} | GSM 지에스엠`;
  const description = [
    post.category,
    post.location,
    post.description
  ].filter(Boolean).join(' ').slice(0, 150);

  const url = `https://www.gsmwash.co.kr/cases/${id}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true }
  };
}

export default async function CaseDetail({ params }: Props) {
  const { id } = await params;
  const post = await getPost(id);

  if (!post) notFound();

  const photos = (
    post.image_urls?.length
      ? post.image_urls
      : [post.image_url]
  ).map(safeUrl).filter(
    (url): url is string => Boolean(url)
  );

  const youtube = safeUrl(post.youtube_url);

  return (
    <main style={{
      maxWidth: 1000,
      margin: '0 auto',
      padding: '32px 20px'
    }}>
      <a href="/">GSM 지에스엠 홈페이지</a>

      <hr />

      <article>
        <p>GSM 자동화세차기 · 시공게시판</p>

        <h1>{post.title}</h1>

        <p>
          {[
            post.category,
            post.location,
            post.created_at?.slice(0, 10)
          ].filter(Boolean).join(' · ')}
        </p>

        <hr />

        <p style={{
          whiteSpace: 'pre-wrap',
          lineHeight: 1.8
        }}>
          {post.description}
        </p>

        {photos.map((url, i) => (
          <img
            key={i}
            src={url}
            alt={`${post.title} 시공사진 ${i + 1}`}
            loading="lazy"
            style={{
              display: 'block',
              width: '100%',
              maxWidth: 900,
              height: 'auto',
              margin: '20px auto',
              borderRadius: 8
            }}
          />
        ))}

        {youtube && (
          <p>
            <a
              href={youtube}
              target="_blank"
              rel="noopener noreferrer"
            >
              유튜브 설치영상 보기
            </a>
          </p>
        )}
      </article>

      <hr />

      <p>GSM 지에스엠 자동화세차기</p>
      <p>
        제조 · 판매 · 시공 · 각종 브랜드 세차기 수리
      </p>
      <p>
        상담 문의: <a href="tel:0316737985">031-673-7985</a>
      </p>

      <a href="/#projects">시공게시판 목록으로 돌아가기</a>
    </main>
  );
}
