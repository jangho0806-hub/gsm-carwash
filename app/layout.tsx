import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  metadataBase: new URL('https://www.gsmwash.co.kr'),
  title: 'GSM 지에스엠 자동화세차기 | 제조·판매·시공',
  description: '지에스엠(GSM) 자동세차기 전문기업. 터널세차기, 문형세차기, 노터치세차기, 코인세차장 제조·판매·시공·각종 브랜드 세차기 수리 가능.',
  keywords:
  keywords: [
    'GSM',
    '지에스엠',
    'GSM세차기',
    '지에스엠세차기',
    'GSM자동세차기',
    'GSM자동화세차기',
    '지에스엠자동세차기',
    '지에스엠자동화세차기',
    '자동세차기',
    '자동화세차기',
    '터널세차기',
    '대형세차기',
    '소형세차기',
    '문형세차기',
    '노터치세차기',
    '셀프세차장',
    '코인세차장',
    '버스세차기',
    '화물차세차기',
    '트럭세차기',
    '세차기수리',
    '자동세차기수리',
    '세차기출장수리',
    '세차기유지보수',
    '세차기부품',
    '세차기제조',
    '세차기판매',
    '세차기설치',
    '세차기제조업체',
    '자동세차기전문업체'
  ],

  alternates: {
    canonical: '/'
  }
};

export default function RootLayout({
  children
}: {
  children: ReactNode
}) {
  return (
    <html lang="ko">
      <head>
        <meta name="naver-site-verification" content="add1cd5cd597ce68e8c1ead9faf98899593045b5" />
        <meta property="og:title" content="GSM 지에스엠 자동화세차기 | 제조·판매·시공" />
        <meta property="og:description" content="지에스엠(GSM) 터널세차기, 문형세차기, 노터치세차기, 코인세차장 전문 제조·판매·시공 기업.각종 브랜드 세차기 수리 가능." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.gsmwash.co.kr/" />
        <meta property="og:site_name" content="GSM 지에스엠 자동화세차기" />
        <meta property="og:locale" content="ko_KR" />
      </head>
      <body>{children}</body>
    </html>
  );
}
