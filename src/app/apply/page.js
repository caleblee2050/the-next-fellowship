"use client";

import { useState } from "react";

export default function ApplyPage() {
    const [formData, setFormData] = useState({
        name: "",
        school: "",
        grade: "",
        phone: "",
        guardianPhone: "",
        interest: "",
        motivation: "",
    });

    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // TODO: API 연동
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="apply-page">
                <div className="container-narrow">
                    <div className="apply-form" style={{ textAlign: "center", padding: "var(--space-4xl) var(--space-2xl)" }}>
                        <div style={{ fontSize: "4rem", marginBottom: "var(--space-lg)" }}>🎉</div>
                        <h2 className="section-title">신청이 완료되었습니다!</h2>
                        <p style={{ color: "var(--text-secondary)", marginBottom: "var(--space-xl)", fontSize: "1rem", lineHeight: 1.7 }}>
                            선정 결과는 문자 및 이메일로 안내드립니다.
                            <br />
                            선착순이 아닌 선정 방식이므로 안심하고 기다려주세요.
                        </p>
                        <a href="/" className="btn btn-secondary">
                            홈으로 돌아가기
                        </a>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="apply-page">
            <div className="container-narrow">
                <div style={{ textAlign: "center", marginBottom: "var(--space-2xl)" }}>
                    <span className="badge badge-accent" style={{ marginBottom: "var(--space-lg)" }}>
                        <iconify-icon icon="ph:pencil-simple-fill" width="14"></iconify-icon>
                        제1회 참가 신청
                    </span>
                    <h1 className="section-title" style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)" }}>
                        참가 신청서
                    </h1>
                    <p className="section-subtitle" style={{ marginBottom: 0 }}>
                        아래 정보를 입력하고 신청해주세요. 선착순이 아닌 선정 방식으로 운영됩니다.
                    </p>
                </div>

                <form className="apply-form" onSubmit={handleSubmit}>
                    {/* 이름 & 학교 */}
                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label form-label-required">이름</label>
                            <input
                                type="text"
                                name="name"
                                className="form-input"
                                placeholder="홍길동"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label form-label-required">학교</label>
                            <input
                                type="text"
                                name="school"
                                className="form-input"
                                placeholder="홍천중학교"
                                value={formData.school}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    {/* 학년 */}
                    <div className="form-group">
                        <label className="form-label form-label-required">학년</label>
                        <select
                            name="grade"
                            className="form-select"
                            value={formData.grade}
                            onChange={handleChange}
                            required
                        >
                            <option value="">학년을 선택하세요</option>
                            <option value="중1">중학교 1학년</option>
                            <option value="중2">중학교 2학년</option>
                            <option value="중3">중학교 3학년</option>
                            <option value="고1">고등학교 1학년</option>
                            <option value="고2">고등학교 2학년</option>
                            <option value="고3">고등학교 3학년</option>
                        </select>
                    </div>

                    {/* 연락처 */}
                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label form-label-required">본인 연락처</label>
                            <input
                                type="tel"
                                name="phone"
                                className="form-input"
                                placeholder="010-0000-0000"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label form-label-required">보호자 연락처</label>
                            <input
                                type="tel"
                                name="guardianPhone"
                                className="form-input"
                                placeholder="010-0000-0000"
                                value={formData.guardianPhone}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    {/* 관심 분야 */}
                    <div className="form-group">
                        <label className="form-label form-label-required">관심 분야</label>
                        <div className="form-radio-group">
                            <label className="form-radio-item">
                                <input
                                    type="radio"
                                    name="interest"
                                    value="마케팅"
                                    onChange={handleChange}
                                    required
                                />
                                <span>마케팅</span>
                            </label>
                            <label className="form-radio-item">
                                <input
                                    type="radio"
                                    name="interest"
                                    value="공학"
                                    onChange={handleChange}
                                />
                                <span>공학</span>
                            </label>
                            <label className="form-radio-item">
                                <input
                                    type="radio"
                                    name="interest"
                                    value="둘 다"
                                    onChange={handleChange}
                                />
                                <span>둘 다 관심 있어요</span>
                            </label>
                        </div>
                    </div>

                    {/* 참가 동기 */}
                    <div className="form-group">
                        <label className="form-label form-label-required">참가 동기</label>
                        <textarea
                            name="motivation"
                            className="form-textarea"
                            placeholder="이 프로그램에 참여하고 싶은 이유를 자유롭게 적어주세요. (선정 심사에 활용됩니다)"
                            value={formData.motivation}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* 안내 */}
                    <div className="form-note">
                        <iconify-icon icon="ph:info-fill" width="16" style={{ color: "var(--primary-light)", marginRight: "8px" }}></iconify-icon>
                        본 프로그램은 <strong>선착순이 아닌 선정 방식</strong>으로 운영됩니다.
                        정원 초과 시 대기자로 등록되며, 취소 발생 시 순차적으로 안내드립니다.
                    </div>

                    {/* 제출 */}
                    <button type="submit" className="btn btn-primary btn-large form-submit" style={{ marginTop: "var(--space-xl)" }}>
                        <iconify-icon icon="ph:paper-plane-right-fill" width="20"></iconify-icon>
                        신청서 제출하기
                    </button>
                </form>
            </div>
        </div>
    );
}
