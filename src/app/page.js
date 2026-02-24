import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <>
      {/* =========================================
          Interactive Luxury Hero Section
          ========================================= */}
      <section className="luxury-hero">
        {/* Background Image & Overlay */}
        <div className="hero-bg-wrapper">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop"
            alt="Premium Architecture"
            className="hero-img"
          />
          <div className="hero-overlay"></div>
        </div>

        {/* Interactive SVG Mask / Drawing Line */}
        <svg className="hero-svg-frame" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path
            className="hero-svg-path"
            d="M 5,5 L 95,5 L 95,95 L 5,95 Z"
          />
          {/* Subtle geometric accents */}
          <circle cx="5" cy="5" r="0.2" fill="var(--primary)" />
          <circle cx="95" cy="5" r="0.2" fill="var(--primary)" />
          <circle cx="95" cy="95" r="0.2" fill="var(--primary)" />
          <circle cx="5" cy="95" r="0.2" fill="var(--primary)" />
        </svg>

        {/* Hero Content */}
        <div className="hero-content">
          <div className="hero-eyebrow">The Next Fellowship 2026</div>
          <h1 className="hero-title">
            미래를 향한<br />
            <i>가장 우아한</i> 도약
          </h1>
          <p className="hero-desc">
            홍천의 인재들을 위한 하이엔드 진로탐색 마스터클래스.<br />
            수도권 최고의 전문가들과 함께 당신의 가능성을 깨우세요.
          </p>
          <div className="hero-actions">
            <Link href="/apply" className="btn btn-primary">
              참여 신청하기
            </Link>
            <Link href="/about" className="btn btn-secondary">
              프로그램 소개 <iconify-icon icon="ph:arrow-right-light"></iconify-icon>
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator">
          <span className="scroll-text">Discover</span>
          <div className="scroll-line"></div>
        </div>
      </section>

      {/* =========================================
          Editorial Features (3 Pillars)
          ========================================= */}
      <section className="editorial-features">
        <div className="container">
          <div className="section-subtitle">Our Philosophy</div>
          <h2 className="section-title">
            탁월함을 만드는<br />
            <span className="text-gradient-gold">3가지 기준</span>
          </h2>

          <div className="editorial-grid">
            {/* Pillar 01 */}
            <div className="ed-card">
              <div className="ed-number">01</div>
              <div className="ed-content">
                <h3 className="ed-title">인사이트</h3>
                <p className="ed-desc">
                  각 분야 최정상 전문가들의 생생한 현장 이야기와 거시적 통찰을 통해 세상을 바라보는 새로운 시야를 엽니다.
                </p>
              </div>
              <div className="ed-img-reveal">
                <img src="https://images.unsplash.com/photo-1542314831-c6a4d14eff42?q=80&w=600&auto=format&fit=crop" alt="Insight" />
              </div>
            </div>

            {/* Pillar 02 */}
            <div className="ed-card">
              <div className="ed-number">02</div>
              <div className="ed-content">
                <h3 className="ed-title">멘토링</h3>
                <p className="ed-desc">
                  SKY 및 명문대 재학생들로 구성된 엘리트 멘토 군단이 1:1 밀착형 학업 및 진로 로드맵을 설계합니다.
                </p>
              </div>
              <div className="ed-img-reveal">
                <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=600&auto=format&fit=crop" alt="Mentoring" />
              </div>
            </div>

            {/* Pillar 03 */}
            <div className="ed-card">
              <div className="ed-number">03</div>
              <div className="ed-content">
                <h3 className="ed-title">컨설팅</h3>
                <p className="ed-desc">
                  데이터 기반의 전문 입시 컨설팅을 무료로 제공하여, 개인의 강점을 극대화하는 최적의 전략을 수립합니다.
                </p>
              </div>
              <div className="ed-img-reveal">
                <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600&auto=format&fit=crop" alt="Consulting" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          Session Preview (Magazine Style)
          ========================================= */}
      <section className="session-preview">
        <div className="container">
          <div className="magazine-layout">
            <div className="mag-left">
              <div className="mag-year">01</div>
              <div className="mag-content">
                <span className="mag-badge">Upcoming Session</span>
                <h2 className="mag-title">
                  제1회<br />더 넥스트 펠로우쉽
                </h2>
                <div style={{ display: "flex", gap: "2rem", marginBottom: "3rem" }}>
                  <div>
                    <div className="text-gold" style={{ fontFamily: "var(--font-sans)", fontSize: "0.8rem", letterSpacing: "0.1em", marginBottom: "0.5rem", textTransform: "uppercase" }}>Date</div>
                    <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem", fontWeight: "300" }}>일정 추후 확정</div>
                  </div>
                  <div>
                    <div className="text-gold" style={{ fontFamily: "var(--font-sans)", fontSize: "0.8rem", letterSpacing: "0.1em", marginBottom: "0.5rem", textTransform: "uppercase" }}>Location</div>
                    <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem", fontWeight: "300" }}>홍천군 소재 (추후 공지)</div>
                  </div>
                </div>
                <Link href="/session" className="btn btn-primary">
                  상세 정보 보기
                </Link>
              </div>
            </div>

            <div className="mag-right">
              <div className="mag-speaker">
                <div className="speaker-avatar-lux">
                  <iconify-icon icon="ph:chart-line-up-light"></iconify-icon>
                </div>
                <h4 style={{ fontFamily: "var(--font-serif)", fontSize: "1.5rem", marginBottom: "0.5rem", fontWeight: "400" }}>경제/경영</h4>
                <p style={{ color: "var(--text-silver)", fontSize: "0.9rem" }}>글로벌 트렌드와 마켓 뷰</p>
              </div>
              <div className="mag-speaker" style={{ transform: "translateY(2rem)" }}>
                <div className="speaker-avatar-lux">
                  <iconify-icon icon="ph:cpu-light"></iconify-icon>
                </div>
                <h4 style={{ fontFamily: "var(--font-serif)", fontSize: "1.5rem", marginBottom: "0.5rem", fontWeight: "400" }}>미래 기술</h4>
                <p style={{ color: "var(--text-silver)", fontSize: "0.9rem" }}>AI와 딥테크 혁신</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
