"use client";
import Link from "next/link";

export default function NavBar() {
  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 10,
        background: "#111827", // dark gray
        color: "white",
        padding: "12px 16px",
        boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          gap: 16,
        }}
      >
        {/* Logo / Title */}
        <Link
          href="/"
          style={{
            fontWeight: 700,
            fontSize: "18px",
            letterSpacing: "0.3px",
            textDecoration: "none",
            color: "white",
          }}
        >
          School Admin
        </Link>

        {/* Links */}
        <div style={{ marginLeft: "auto", display: "flex", gap: 14 }}>
          <Link href="/" style={{ color: "white", textDecoration: "none" }}>
            Home
          </Link>
          <Link
            href="/addSchool"
            style={{ color: "white", textDecoration: "none" }}
          >
            Add School
          </Link>
          <Link
            href="/showSchools"
            style={{ color: "white", textDecoration: "none" }}
          >
            Show Schools
          </Link>
        </div>
      </div>
    </nav>
  );
}
