"use client";

import Link from "next/link";

export default function Footer() {
    const handleCopyLink = () => {
        navigator.clipboard.writeText(window.location.origin);
        alert("사이트 주소가 복사되었습니다.");
    };

    return (
        <footer className="footer-lux">
            <div className="container">
                <div className="footer-top">
                    {/* Brand & Intro */}
                    <div>
                        <div className="footer-brand">
                            <iconify-icon icon="ph:star-four-fill" style={{ color: "var(--primary)", marginRight: "8px" }}></iconify-icon>
                            The Next Fellowship
                        </div>
                        <p style={{ color: "var(--text-silver)", fontSize: "0.9rem", lineHeight: "1.7", maxWidth: "400px" }}>
                            홍천 지역 청소년들에게 수도권 수준의 진로탐색 기회를 제공하는 프로그램입니다.
                            전문가 강연, 대학생 멘토링, 진학 컨설팅을 한 곳에서 경험하세요.
                        </p>
                    </div>

                    {/* Links: Pages */}
                    <div>
                        <h4 className="footer-links-title">페이지</h4>
                        <ul className="footer-link-list">
                            <li><Link href="/" className="footer-link-lux">홈</Link></li>
                            <li><Link href="/session" className="footer-link-lux">현재 회차</Link></li>
                            <li><Link href="/about" className="footer-link-lux">프로그램 소개</Link></li>
                            <li><Link href="/archive" className="footer-link-lux">지난 회차</Link></li>
                            <li><Link href="/vote" className="footer-link-lux">주제 투표</Link></li>
                        </ul>
                    </div>

                    {/* Links: Actions */}
                    <div>
                        <h4 className="footer-links-title">참여하기</h4>
                        <ul className="footer-link-list">
                            <li><Link href="/apply" className="footer-link-lux" style={{ color: "var(--primary)" }}>참가 신청</Link></li>
                            <li><Link href="/vote" className="footer-link-lux">주제 투표</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2026 The Next Fellowship. All rights reserved.</p>
                    <div className="social-links">
                        <button onClick={handleCopyLink} aria-label="링크 복사">
                            <iconify-icon icon="ph:link-light"></iconify-icon>
                        </button>
                        <button aria-label="카카오톡 공유">
                            <iconify-icon icon="ph:chat-circle-light"></iconify-icon>
                        </button>
                        <button aria-label="QR 코드">
                            <iconify-icon icon="ph:qr-code-light"></iconify-icon>
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
}
