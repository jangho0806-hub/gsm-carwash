import Cases from './cases';
import HeroPhoto from './HeroPhoto';
const products=[['터널세차기','소형 중형 rv 차량 흐름에 적합한 고효율 자동 세차 시스템으로, 빠른 처리량과 안정적인 운영이 강점입니다.','대량 세차 대응 · 운영 효율 향상 · 맞춤형 설계 가능'],['문형 대형 세차기','버스, 화물차, 특장차 등 대형 차량에 적합한 자동 세차 설비입니다.','대형 차량 전용 · 강력한 세척 성능 · 내구성 중심 설계'],['문형 소형 세차기','승용차 및 소형 차량 대상의 자동 세차 시스템으로, 공간 효율과 경제성을 함께 고려했습니다.','소형 부지 적합 · 가성비 운영 · 간편한 유지관리'],['노터치 세차기','차량 외관 접촉 없이 세척하는 방식으로 스크래치 부담을 줄이고 프리미엄 세차 경험을 제공합니다.','비접촉 세차 · 도장면 부담 완화 · 프리미엄 고객층 적합'],['코인세차장 제조·판매','코인세차장 구축에 필요한 장비 제조부터 현장 적용까지 통합 지원하는 솔루션입니다.','창업/운영 맞춤 · 장비 제조·공급 · 현장 중심 지원'],
['각종 브랜드 세차기 수리',
'자동세차기, 셀프·코인세차장, 노터치세차장 등 다양한 세차 설비의 고장 진단, 수리 및 유지보수 서비스를 제공합니다.',
'고장 진단 · 부품 교체 · 출장 수리 · 유지보수']];
export default function Home(){return <><header><div className="wrap nav"><a href="/"><strong>GSM</strong> 자동화세차기<small>자동차 자동화 세차기 제조 · 판매 전문기업</small></a><nav><a href="#about">회사소개</a><a href="#products">제품소개</a><a href="#projects">시공게시판</a><a href="#contact">문의안내</a></nav></div></header><main><section className="hero"><div className="wrap"><div className="heroText"><small>제조 · 판매 · 시공 · 유지관리 · 각종 브랜드 세차기 수리</small><h1>자동세차 설비의 기준,<br/>GSM자동화세차기</h1><p>터널세차기, 문형 대형/소형 세차기, 노터치 세차기, 코인세차장까지 현장에 맞는 자동 세차 솔루션을 설계하고 제조·판매하는 전문 회사입니다.</p><a className="button" href="#contact">상담 문의</a> <a className="button secondary" href="https://www.youtube.com/@gsm1613">설치영상 유튜브 클릭</a></div><HeroPhoto/></div></section><section id="about" className="wrap section"><small>ABOUT COMPANY</small><h2>회사를 소개합니다</h2><p>GSM자동화세차기는 자동차 자동화 세차 설비 분야에서 축적된 경험을 바탕으로, 고객 현장에 적합한 세차 시스템을 제안하고 제조·판매·시공까지 일괄 대응하는 기업입니다. 단순한 장비 공급을 넘어 운영 효율, 유지관리 편의성, 고객 만족도를 함께 고려한 솔루션을 제공합니다.</p><p><b>회사명</b> GSM자동화세차기　 <b>사업분야</b> 자동세차기 제조 · 판매 · 시공 · 유지관리</p></section><section id="products" className="muted"><div className="wrap section"><small>PRODUCTS</small><h2>주요 제품 소개</h2><div className="grid">{products.map(([title,desc,features],i)=><article key={title}><small>0{i+1}</small><h3>{title}</h3><p>{desc}</p><small>{features}</small></article>)}</div></div></section><section id="projects" className="wrap section"><small>PROJECTS</small><h2>시공 게시판</h2><Cases/></section>
<section id="contact" className="contact">
  <div className="wrap section" style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(min(100%, 360px),1fr))",
    gap: 36
  }}>
    <div>
      <h2>문의 안내</h2>
      <p>문의 및 회사정보</p>
      <h3><a href="tel:0316737985">031-673-7985</a></h3>
      <p>
        <strong style={{fontSize: "22px"}}>
  박성우 대표 : <a href="tel:01090210010">010-9021-0010</a>
</strong><br/>
        FAX: 031-672-2697<br/>
        주소: 경기도 안성시 미양면 안골길 41-22 6동<br/>
        이메일: <a href="mailto:gsm1221@naver.com">gsm1221@naver.com</a>
      </p>
    </div>
    <div>
      <h2>A/S 및 유지보수</h2>
      <p>각종 브랜드 세차기 수리 및 유지보수</p>
      <h3><a href="tel:01039889997">010-3988-9997</a></h3>
      <p>담당자 : 박장호 차장</p>
    </div>
  </div>
</section>
</main>
<footer className="wrap">
  © 2026 GSM자동화세차기. All Rights Reserved. | 홈페이지 관리자 : 박장호 차장 | <a href="/admin">관리자</a>
</footer>
</>}

