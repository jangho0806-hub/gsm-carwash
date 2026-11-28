import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  metadataBase: new URL('https://www.gsmwash.co.kr'),
  title: 'GSM 지에스엠 자동화세차기 | 제조·판매·시공',
  description: '지에스엠(GSM) 자동화세차기 전문기업. 터널세차기, 문형세차기, 노터치세차기, 코인세차장 제조·판매·시공·유지관리. 경기도 안성시.',
  keywords: [
    'GSM', '지에스엠', '지에스엠 세차기',
    '지에스엠 자동화세차기', 'GSM 자동세차기',
    '자동세차기 제조', '터널세차기',
    '문형세차기', '노터치세차기', '코인세차장'
  ],
  alternates: {
    canonical: '/'
  },
  verification: {
    other: {
      'naver-site-verification':
        'add1cd5cd597ce68e8c1ead9faf98899593045b5'
    }
  }
};

export default function RootLayout({
  children
}: {
  children: ReactNode
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
