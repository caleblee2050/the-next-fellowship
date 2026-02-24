export const metadata = {
    title: "주제 투표 | The Next Fellowship",
    description: "다음 회차의 주제를 투표로 결정하세요.",
};

export default function VotePage() {
    const topics = [
        { name: "의학 / 생명과학", emoji: "🔬", votes: 42 },
        { name: "경영 / 경제학", emoji: "📊", votes: 38 },
        { name: "컴퓨터 과학 / AI", emoji: "💻", votes: 55 },
        { name: "예술 / 디자인", emoji: "🎨", votes: 29 },
        { name: "법학 / 사회과학", emoji: "⚖️", votes: 21 },
        { name: "건축 / 환경공학", emoji: "🏗️", votes: 17 },
    ];

    const maxVotes = Math.max(...topics.map((t) => t.votes));

    return (
        <div style={{ paddingTop: "calc(var(--nav-height) + var(--space-3xl))", minHeight: "80vh" }}>
            <div className="container-narrow">
                <div style={{ textAlign: "center", marginBottom: "var(--space-3xl)" }}>
                    <span className="badge badge-accent" style={{ marginBottom: "var(--space-lg)" }}>
                        <iconify-icon icon="ph:chart-bar-fill" width="14"></iconify-icon>
                        주제 투표
                    </span>
                    <h1 className="section-title" style={{ fontSize: "clamp(2rem, 5vw, 3rem)" }}>
                        다음 회차 주제를 골라주세요
                    </h1>
                    <p className="section-subtitle" style={{ marginBottom: 0 }}>
                        가장 많이 득표한 2개 분야가 다음 회차의 주제로 선정됩니다
                    </p>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-md)" }}>
                    {topics
                        .sort((a, b) => b.votes - a.votes)
                        .map((topic, i) => (
                            <div
                                key={i}
                                className="card"
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "var(--space-lg)",
                                    padding: "var(--space-lg) var(--space-xl)",
                                    cursor: "pointer",
                                }}
                            >
                                <span style={{ fontSize: "1.8rem" }}>{topic.emoji}</span>
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontWeight: 600, marginBottom: "6px" }}>{topic.name}</div>
                                    <div style={{ position: "relative", height: "6px", background: "var(--bg-secondary)", borderRadius: "3px", overflow: "hidden" }}>
                                        <div
                                            style={{
                                                position: "absolute",
                                                top: 0,
                                                left: 0,
                                                height: "100%",
                                                width: `${(topic.votes / maxVotes) * 100}%`,
                                                background: i === 0 ? "var(--gradient-primary)" : i === 1 ? "var(--gradient-accent)" : "var(--border)",
                                                borderRadius: "3px",
                                                transition: "width 0.5s ease",
                                            }}
                                        />
                                    </div>
                                </div>
                                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--text-secondary)", minWidth: "40px", textAlign: "right" }}>
                                    {topic.votes}
                                </span>
                            </div>
                        ))}
                </div>

                <div className="form-note" style={{ margin: "var(--space-2xl) 0" }}>
                    <iconify-icon icon="ph:info-fill" width="16" style={{ color: "var(--primary-light)", marginRight: "8px" }}></iconify-icon>
                    투표는 현재 샘플 데이터입니다. 실제 투표 기능은 추후 오픈됩니다.
                </div>
            </div>
        </div>
    );
}
