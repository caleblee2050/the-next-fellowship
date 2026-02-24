"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navigation() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [pathname]);

    const navLinks = [
        { name: "홈", path: "/" },
        { name: "현재 회차", path: "/session" },
        { name: "프로그램 소개", path: "/about" },
        { name: "지난 회차", path: "/archive" },
        { name: "주제 투표", path: "/vote" },
    ];

    return (
        <>
            <nav className={`nav ${isScrolled ? "scrolled" : ""}`}>
                <div className="nav-inner">
                    <Link href="/" className="nav-logo">
                        <iconify-icon icon="ph:star-four-fill" className="nav-logo-icon"></iconify-icon>
                        TNF
                    </Link>

                    <ul className="nav-links">
                        {navLinks.map((link) => (
                            <li key={link.path}>
                                <Link
                                    href={link.path}
                                    className={`nav-link ${pathname === link.path ? "active" : ""}`}
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <Link href="/apply" className="nav-cta">
                        참여 신청
                    </Link>

                    <button
                        className="nav-mobile-toggle"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle Menu"
                    >
                        <iconify-icon
                            icon={isMobileMenuOpen ? "ph:x-light" : "ph:list-light"}
                        ></iconify-icon>
                    </button>
                </div>
            </nav>

            {/* Fullscreen Mobile Menu Overlay */}
            <div className={`nav-mobile-menu ${isMobileMenuOpen ? "open" : ""}`}>
                {navLinks.map((link) => (
                    <Link key={link.path} href={link.path}>
                        {link.name}
                    </Link>
                ))}
                <Link href="/apply" style={{ color: "var(--primary)", marginTop: "2rem" }}>
                    참여 신청하기
                </Link>
            </div>
        </>
    );
}
