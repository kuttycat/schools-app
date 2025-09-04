"use client";
import { useEffect, useState } from "react";

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/schools", { cache: "no-store" });
        const data = await res.json();
        if (data.success) setSchools(data.schools || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div style={{ maxWidth: 1100, margin: "30px auto", padding: "0 16px" }}>
      <h2 style={{ textAlign: "center", marginBottom: 20 }}>Schools</h2>

      {loading && <p>Loading…</p>}

      {!loading && schools.length === 0 && (
        <div style={{ textAlign: "center", opacity: 0.7 }}>
          <p>No schools yet.</p>
          <a href="/addSchool" style={{ color: "#0070f3", textDecoration: "underline" }}>
            Add your first school
          </a>
        </div>
      )}

      {/* Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
          gap: 16,
        }}
      >
        {schools.map((s) => (
          <div
            key={s.id}
            style={{
              border: "1px solid #e5e7eb",
              borderRadius: 10,
              overflow: "hidden",
              background: "#fff",
              boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
            }}
          >
            <div style={{ width: "100%", aspectRatio: "4 / 3", background: "#f3f4f6" }}>
              {/* If image missing, keep a gray box */}
              {s.image ? (
                <img
                  src={`/schoolImages/${s.image}`}
                  alt={s.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  loading="lazy"
                />
              ) : null}
            </div>
            <div style={{ padding: 12 }}>
              <div style={{ fontWeight: 600, marginBottom: 6 }}>{s.name}</div>
              <div style={{ color: "#374151", fontSize: 14 }}>{s.address}</div>
              <div style={{ color: "#6b7280", fontSize: 13, marginTop: 4 }}>{s.city}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
