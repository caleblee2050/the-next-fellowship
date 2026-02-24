import Link from "next/link";

export const metadata = {
    title: "제1회 프로그램 | The Next Fellowship",
    description: "현재 회차의 연사, 멘토, 진학 컨설팅 정보를 확인하세요.",
};

export default function SessionPage() {
    const speakers = [
        {
            name: "연사 A",
            field: "마케팅",
            title: "마케팅 전문가",
            bio: "10년 이상의 마케팅 경력을 보유한 현업 전문가. 브랜드 전략, 디지털 마케팅, 소비자 심리학에 대한 깊이 있는 인사이트를 공유합니다.",
            icon: "ph:chart-line-up-fill",
            badgeClass: "badge-primary",
            color: "var(--primary-light)",
        },
        {
            name: "연사 B",
            field: "공학",
            title: "공학 전문가",
            bio: "첨단 기술 분야에서 활약하는 엔지니어. 로봇공학, AI, 지속가능 에너지 등 미래 공학의 가능성을 탐색합니다.",
            icon: "ph:gear-six-fill",
            badgeClass: "badge-secondary",
            color: "var(--secondary-light)",
        },
    ];

    const mentors = [
        { name: "김OO", university: "서울대학교", major: "경영학과", initial: "김" },
        { name: "이OO", university: "연세대학교", major: "전자공학과", initial: "이" },
        { name: "박OO", university: "고려대학교", major: "마케팅학과", initial: "박" },
        { name: "정OO", university: "KAIST", major: "기계공학과", initial: "정" },
    ];

    const timelineSteps = [
        { label: "주제 투표", date: "투표 완료", status: "done" },
        { label: "연사 섭외", date: "확정", status: "done" },
        { label: "신청 접수", date: "접수 중", status: "active" },
        { label: "선정 발표", date: "추후 안내", status: "" },
        { label: "프로그램 진행", date: "추후 확정", status: "" },
    ];

    const consultingFeatures = [
        { icon: "✓", text: "내신 점수 기반 학교 선택 가이드" },
        { icon: "✓", text: "고교 학점제 과목 선택 전략" },
        { icon: "✓", text: "생활기록부 작성 코칭" },
        { icon: "✓", text: "자기소개서 작성 멘토링" },
    ];

    return (
        <>
            {/* Session Hero */}
            <section className="session-hero">
                <div className="container">
                    <div className="session-header">
                        <div className="session-number">Session 01</div>
                        <h1 className="section-title" style={{ fontSize: "clamp(2rem, 5vw, 3rem)" }}>
                            제1회 The Next Fellowship
                        </h1>
                        <div className="session-date">
                            <iconify-icon icon="ph:calendar-dots-fill" width="18"></iconify-icon>
                            일정 추후 확정
                        </div>
                    </div>
                </div>
            </section>

            {/* Speakers */}
            <section className="section">
                <div className="container">
                    <h2 className="section-title">이번 회차 연사</h2>
                    <p className="section-subtitle">2개 분야의 전문가가 여러분의 진로탐색을 도와드립니다</p>

                    <div className="speakers-grid">
                        {speakers.map((speaker, i) => (
                            <div key={i} className="speaker-card">
                                <div className="speaker-image">
                                    <div className="speaker-image-placeholder">
                                        <iconify-icon icon={speaker.icon} width="64" style={{ color: speaker.color }}></iconify-icon>
                                    </div>
                                </div>
                                <div className="speaker-info">
                                    <span className={`badge ${speaker.badgeClass} speaker-field-badge`}>
                                        {speaker.field}
                                    </span>
                                    <h3 className="speaker-name">{speaker.name}</h3>
                                    <p className="speaker-title">{speaker.title}</p>
                                    <p className="speaker-bio">{speaker.bio}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mentors */}
            <section className="section mentors-section">
                <div className="container">
                    <h2 className="section-title">대학생 멘토</h2>
                    <p className="section-subtitle">각 분야를 전공하는 대학생 멘토들이 소그룹 멘토링을 진행합니다</p>

                    <div className="mentors-scroll">
                        {mentors.map((mentor, i) => (
                            <div key={i} className="mentor-card">
                                <div className="mentor-avatar">{mentor.initial}</div>
                                <div className="mentor-name">{mentor.name}</div>
                                <div className="mentor-uni">{mentor.university}</div>
                                <div className="mentor-major">{mentor.major}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Consulting */}
            <section className="section">
                <div className="container">
                    <div className="consulting-section">
                        <div className="consulting-header">
                            <div className="consulting-icon">
                                <iconify-icon icon="ph:graduation-cap-fill" width="24" style={{ color: "var(--accent)" }}></iconify-icon>
                            </div>
                            <div>
                                <h3 className="consulting-title">진학 컨설팅</h3>
                                <p className="consulting-company">윤앤고 컨설팅 × UNESCO</p>
                            </div>
                        </div>

                        <div className="consulting-features">
                            {consultingFeatures.map((f, i) => (
                                <div key={i} className="consulting-feature">
                                    <span className="consulting-feature-icon">{f.icon}</span>
                                    {f.text}
                                </div>
                            ))}
                        </div>

                        <div className="consulting-note">
                            <iconify-icon icon="ph:info-fill" width="18" style={{ color: "var(--accent)", flexShrink: 0 }}></iconify-icon>
                            <span>
                                진학 컨설팅은 1:1 또는 소그룹 형태로 진행되며, 정확한 대상 인원 및 제공 방식은
                                UNESCO 미팅 후 확정됩니다. 서초·청담 지역에서만 접할 수 있던 수준의 상담 서비스를
                                홍천 지역 학생들에게 무료로 제공합니다.
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="section timeline-section">
                <div className="container">
                    <h2 className="section-title">진행 일정</h2>
                    <p className="section-subtitle">참가부터 프로그램 진행까지의 전체 타임라인</p>

                    <div className="timeline">
                        {timelineSteps.map((step, i) => (
                            <div key={i} className={`timeline-item ${step.status}`}>
                                <div className="timeline-dot"></div>
                                <div>
                                    <div className="timeline-label">{step.label}</div>
                                    <div className="timeline-date">{step.date}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section" style={{ textAlign: "center" }}>
                <div className="container">
                    <h2 className="section-title">지금 바로 신청하세요</h2>
                    <p className="section-subtitle">선착순이 아닌 선정 방식이므로, 서두르지 않아도 됩니다</p>
                    <Link href="/apply" className="btn btn-primary btn-large">
                        <iconify-icon icon="ph:pencil-simple-bold" width="20"></iconify-icon>
                        참가 신청하기
                    </Link>
                </div>
            </section>
        </>
    );
}
