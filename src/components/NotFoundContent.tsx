"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import Link from "next/link";

const quickServices = [
  { label: "Braces", slug: "braces", icon: "🦷" },
  { label: "Root Canal Treatment", slug: "root-canal-treatment", icon: "🔬" },
  { label: "Dental Implants", slug: "dental-implant", icon: "🏆" },
  { label: "Teeth Whitening", slug: "teeth-whitening", icon: "✨" },
  { label: "Aligners", slug: "aligners", icon: "💎" },
];

export default function NotFoundContent() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-background flex flex-col">
        {/* Hero Section */}
        <section className="flex-1 flex flex-col items-center justify-center px-4 pt-28 pb-16 md:pt-36 md:pb-24 relative overflow-hidden">
          {/* Decorative background blobs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div
              style={{
                position: "absolute",
                top: "-10%",
                right: "-8%",
                width: "480px",
                height: "480px",
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(200,169,106,0.12) 0%, transparent 70%)",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: "0",
                left: "-10%",
                width: "420px",
                height: "420px",
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(47,111,237,0.08) 0%, transparent 70%)",
              }}
            />
          </div>

          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-20 max-w-5xl w-full mx-auto">
            {/* Left — Text Content */}
            <div className="flex-1 text-center lg:text-left">
              {/* 404 Badge */}
              <div
                className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full text-sm font-medium"
                style={{
                  background: "rgba(200,169,106,0.12)",
                  color: "var(--color-accent)",
                  border: "1px solid rgba(200,169,106,0.3)",
                }}
              >
                <span>Error 404</span>
                <span>•</span>
                <span>Page Not Found</span>
              </div>

              <h1
                className="font-playfair font-bold leading-tight mb-5"
                style={{
                  fontSize: "clamp(2.2rem, 5vw, 3.5rem)",
                  color: "var(--color-text)",
                }}
              >
                Oops! We couldn&apos;t find
                <br />
                <span style={{ color: "var(--color-primary)" }}>
                  this service page.
                </span>
              </h1>

              <p
                className="leading-relaxed mb-8 max-w-md mx-auto lg:mx-0"
                style={{
                  fontSize: "1.05rem",
                  color: "var(--color-text-muted)",
                }}
              >
                The treatment or service page you&apos;re looking for may have
                been moved, renamed, or is temporarily unavailable. Don&apos;t
                worry — your perfect smile is still just a click away.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  href="/"
                  className="btn btn-primary"
                  style={{ minWidth: "180px", justifyContent: "center" }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M19 12H5M12 5l-7 7 7 7" />
                  </svg>
                  Back to Home
                </Link>

                <Link
                  href="/services"
                  className="btn btn-outline"
                  style={{ minWidth: "210px", justifyContent: "center" }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                  View All Dental Services
                </Link>
              </div>
            </div>

            {/* Right — Dental Illustration SVG */}
            <div className="shrink-0 flex items-center justify-center">
              <DentalIllustration />
            </div>
          </div>

          {/* Quick Service Links */}
          <div className="relative z-10 mt-16 md:mt-20 w-full max-w-3xl mx-auto">
            <p
              className="text-center text-sm font-semibold uppercase tracking-widest mb-6"
              style={{ color: "var(--color-accent)" }}
            >
              Popular Services
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {quickServices.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group flex flex-col items-center gap-2 p-4 rounded-2xl text-center transition-all duration-300"
                  style={{
                    background: "var(--color-surface)",
                    border: "1.5px solid var(--border)",
                    color: "var(--color-text)",
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget;
                    el.style.borderColor = "var(--color-accent)";
                    el.style.boxShadow = "0 8px 24px rgba(200,169,106,0.18)";
                    el.style.transform = "translateY(-3px)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget;
                    el.style.borderColor = "var(--border)";
                    el.style.boxShadow = "none";
                    el.style.transform = "translateY(0)";
                  }}
                >
                  <span role="img" aria-hidden="true" className="text-2xl">
                    {service.icon}
                  </span>
                  <span
                    className="text-xs font-medium leading-tight"
                    style={{ color: "var(--color-text)" }}
                  >
                    {service.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingButtons />
    </>
  );
}

/* ─── Inline Dental Tooth Illustration ─── */
function DentalIllustration() {
  return (
    <svg
      width="320"
      height="320"
      viewBox="0 0 320 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Friendly dental tooth illustration"
      role="img"
      style={{ maxWidth: "100%", height: "auto" }}
    >
      {/* Background circle */}
      <circle cx="160" cy="160" r="150" fill="rgba(47,111,237,0.06)" />
      <circle
        cx="160"
        cy="160"
        r="130"
        fill="rgba(200,169,106,0.08)"
        stroke="rgba(200,169,106,0.2)"
        strokeWidth="1.5"
        strokeDasharray="8 6"
      />

      {/* Tooth body */}
      <path
        d="M160 60
          C140 60 118 70 110 92
          C102 114 108 132 100 150
          C92 170 82 185 90 205
          C96 218 112 224 124 218
          C134 213 140 200 148 192
          C152 188 156 186 160 186
          C164 186 168 188 172 192
          C180 200 186 213 196 218
          C208 224 224 218 230 205
          C238 185 228 170 220 150
          C212 132 218 114 210 92
          C202 70 180 60 160 60Z"
        fill="white"
        stroke="#e2e8f0"
        strokeWidth="2"
        filter="url(#shadow)"
      />

      {/* Tooth root left */}
      <path
        d="M130 195 C125 210 118 228 122 245 C126 258 136 262 142 255 C148 248 148 232 150 218"
        fill="white"
        stroke="#e2e8f0"
        strokeWidth="2"
      />
      {/* Tooth root right */}
      <path
        d="M190 195 C195 210 202 228 198 245 C194 258 184 262 178 255 C172 248 172 232 170 218"
        fill="white"
        stroke="#e2e8f0"
        strokeWidth="2"
      />

      {/* Tooth highlight sheen */}
      <path
        d="M126 80 C122 92 120 105 124 116"
        stroke="rgba(200,169,106,0.5)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M138 72 C134 82 133 94 136 103"
        stroke="rgba(200,169,106,0.35)"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Face — eyes */}
      <ellipse cx="143" cy="118" rx="7" ry="9" fill="#1F2937" />
      <ellipse cx="177" cy="118" rx="7" ry="9" fill="#1F2937" />
      {/* Eye shine */}
      <circle cx="146" cy="115" r="2.5" fill="white" />
      <circle cx="180" cy="115" r="2.5" fill="white" />

      {/* Face — smile */}
      <path
        d="M143 140 Q160 158 177 140"
        stroke="#1F2937"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />

      {/* Rosy cheeks */}
      <circle cx="128" cy="135" r="6" fill="rgba(239,68,68,0.2)" />
      <circle cx="192" cy="135" r="6" fill="rgba(239,68,68,0.2)" />

      {/* Defs for shadow */}
      <defs>
        <filter id="shadow" x="0" y="0" width="320" height="320">
          <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000" floodOpacity="0.1" />
        </filter>
      </defs>
    </svg>
  );
}
