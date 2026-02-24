export const metadata = {
    title: "프로그램 소개 | The Next Fellowship",
    description: "The Next Fellowship의 설립 취지, 운영 구조, 파트너를 소개합니다.",
};

export default function AboutPage() {
    const values = [
        {
            icon: "🌏",
            title: "지역 격차 해소",
            desc: "수도권에 집중된 진로·진학 자원을 홍천 지역 청소년들에게 동등하게 제공합니다.",
        },
        {
            icon: "🤝",
            title: "현장 전문가 연결",
            desc: "현업에서 활동하는 전문가와의 직접 소통을 통해 현실적인 진로 탐색을 돕습니다.",
        },
        {
            icon: "🎓",
            title: "맞춤형 컨설팅",
            desc: "개인별 상황에 맞는 진학 전략과 생기부·자소서 작성까지 밀착 지원합니다.",
        },
    ];

    const processSteps = [
        { num: 1, title: "주제 투표", desc: "학생들이 원하는 분야에 투표" },
        { num: 2, title: "연사 섭외", desc: "해당 분야 전문가 초청" },
        { num: 3, title: "신청 접수", desc: "참가 신청서 제출" },
        { num: 4, title: "선정 발표", desc: "심사 후 참가자 확정" },
        { num: 5, title: "프로그램 진행", desc: "강연 + 멘토링 + 컨설팅" },
    ];

    const partners = [
        { icon: "🏫", name: "해밀학교" },
        { icon: "🌐", name: "UNESCO" },
        { icon: "📚", name: "윤앤고 컨설팅" },
    ];

    return (
        <>
            {/* About Hero */}
            <section className="about-hero">
                <div className="container">
                    <span className="badge badge-primary" style={{ marginBottom: "var(--space-lg)" }}>
                        <iconify-icon icon="ph:info-fill" width="14"></iconify-icon>
                        프로그램 소개
                    </span>
                    <h1 className="section-title" style={{ fontSize: "clamp(2rem, 5vw, 3rem)" }}>
                        The Next Fellowship
                    </h1>
                    <p className="about-mission">
                        홍천 지역 청소년들에게 진로탐색의 기회를 열어주는 프로그램입니다.
                        해밀학교에서 진행하던 교육을 지역사회로 확대하고, 이전 &quot;호모 쿵푸스&quot; 프로그램의
                        후속으로 외부 전문가들이 청소년들에게 다양한 직업 세계를 소개합니다.
                    </p>
                </div>
            </section>

            {/* Values */}
            <section className="section">
                <div className="container">
                    <div style={{ textAlign: "center", marginBottom: "var(--space-3xl)" }}>
                        <h2 className="section-title">왜 The Next Fellowship인가</h2>
                        <p className="section-subtitle">우리가 이 프로그램을 만든 이유</p>
                    </div>

                    <div className="about-values">
                        {values.map((v, i) => (
                            <div key={i} className="about-value-card">
                                <div className="about-value-icon">{v.icon}</div>
                                <h3 className="about-value-title">{v.title}</h3>
                                <p className="about-value-desc">{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How it works */}
            <section className="section" style={{ background: "var(--bg-secondary)" }}>
                <div className="container">
                    <div style={{ textAlign: "center", marginBottom: "var(--space-3xl)" }}>
                        <h2 className="section-title">운영 프로세스</h2>
                        <p className="section-subtitle">학생들의 의견으로 시작하여, 전문가와의 만남까지</p>
                    </div>

                    <div className="process-steps">
                        {processSteps.map((step) => (
                            <div key={step.num} className="process-step">
                                <div className="process-step-number">{step.num}</div>
                                <div className="process-step-title">{step.title}</div>
                                <div className="process-step-desc">{step.desc}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Program Structure */}
            <section className="section">
                <div className="container">
                    <div style={{ textAlign: "center", marginBottom: "var(--space-3xl)" }}>
                        <h2 className="section-title">프로그램 구성</h2>
                        <p className="section-subtitle">매 회차 3가지 핵심 요소를 경험할 수 있습니다</p>
                    </div>

                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">
                                <iconify-icon icon="ph:microphone-stage-fill" width="32"></iconify-icon>
                            </div>
                            <h3 className="feature-title">메인 연사 2명</h3>
                            <p className="feature-desc">
                                각 회차마다 서로 다른 2개 분야의 전문가를 초청합니다.
                                참가자들은 두 분야 강연을 모두 들을 수 있습니다.
                            </p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">
                                <iconify-icon icon="ph:student-fill" width="32"></iconify-icon>
                            </div>
                            <h3 className="feature-title">대학생 멘토</h3>
                            <p className="feature-desc">
                                해당 전공에 재학 중인 대학생들이 소그룹 멘토링을 통해
                                실제 대학 생활과 진로에 대한 생생한 경험을 나눕니다.
                            </p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">
                                <iconify-icon icon="ph:book-open-text-fill" width="32"></iconify-icon>
                            </div>
                            <h3 className="feature-title">진학 컨설팅</h3>
                            <p className="feature-desc">
                                윤앤고 컨설팅 회사가 참여하여 내신 기반 학교 선택,
                                학점제 과목, 생기부·자소서 등 맞춤형 진학 지도를 제공합니다.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Partners */}
            <section className="section" style={{ background: "var(--bg-secondary)" }}>
                <div className="container">
                    <div style={{ textAlign: "center", marginBottom: "var(--space-3xl)" }}>
                        <h2 className="section-title">파트너</h2>
                        <p className="section-subtitle">함께 만들어가는 기관들</p>
                    </div>

                    <div className="partners-grid">
                        {partners.map((p, i) => (
                            <div key={i} className="partner">
                                <div className="partner-logo">{p.icon}</div>
                                <div className="partner-name">{p.name}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
