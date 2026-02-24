export const metadata = {
    title: "지난 회차 | The Next Fellowship",
    description: "지난 프로그램의 강연 영상, 포토 갤러리를 확인하세요.",
};

export default function ArchivePage() {
    return (
        <div style={{ paddingTop: "calc(var(--nav-height) + var(--space-3xl))", minHeight: "80vh" }}>
            <div className="container" style={{ textAlign: "center" }}>
                <span className="badge badge-secondary" style={{ marginBottom: "var(--space-lg)" }}>
                    <iconify-icon icon="ph:archive-fill" width="14"></iconify-icon>
                    아카이브
                </span>
                <h1 className="section-title" style={{ fontSize: "clamp(2rem, 5vw, 3rem)" }}>
                    지난 회차
                </h1>
                <p className="section-subtitle">
                    이전 프로그램의 강연 영상과 포토 갤러리를 확인할 수 있습니다
                </p>

                <div className="card" style={{ maxWidth: 500, margin: "var(--space-2xl) auto", textAlign: "center" }}>
                    <div style={{ fontSize: "3rem", marginBottom: "var(--space-md)" }}>📚</div>
                    <h3 style={{ fontFamily: "var(--font-display)", marginBottom: "var(--space-sm)" }}>
                        아직 진행된 회차가 없습니다
                    </h3>
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
                        첫 번째 프로그램이 진행되면 여기에서 확인할 수 있습니다
                    </p>
                </div>
            </div>
        </div>
    );
}
