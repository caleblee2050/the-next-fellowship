"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function FloatingCTA() {
    const [isVisible, setIsVisible] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            // Show CTA only if scrolled past Hero (approx 600px)
            setIsVisible(window.scrollY > 600);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Hide on apply page (it's redundant there)
    if (pathname === "/apply") {
        return null;
    }

    return (
        <div
            className="floating-cta"
            style={{
                opacity: isVisible ? 1 : 0,
                pointerEvents: isVisible ? "auto" : "none",
                transform: isVisible ? "translateY(0)" : "translateY(20px)",
                transition: "all 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
        >
            <Link href="/apply" className="floating-cta-btn">
                <iconify-icon icon="ph:pencil-simple-line-light" style={{ fontSize: "1.2rem" }}></iconify-icon>
                참여 신청하기
            </Link>
        </div>
    );
}
