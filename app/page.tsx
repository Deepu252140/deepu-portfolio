"use client";

import { motion } from "framer-motion";

export default function Home() {
  return (
    <div style={{ fontFamily: "Inter, sans-serif", backgroundColor: "#0f172a", color: "white" }}>

      {/* HERO SECTION */}
      <section
        style={{
          position: "relative",
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          overflow: "hidden"
        }}
      >
        {/* VIDEO */}
        <video
          autoPlay
          muted
          loop
          playsInline
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            top: 0,
            left: 0
          }}
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>

        {/* OVERLAY */}
        <div
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.6)"
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          style={{ position: "relative", zIndex: 2, maxWidth: "900px", padding: "0 20px" }}
        >
          <h1 style={{ fontSize: "4rem", fontWeight: 800, marginBottom: "20px" }}>
            Deepu Kumar Sharma
          </h1>

          <p style={{ fontSize: "1.6rem", marginBottom: "20px" }}>
            Future <span style={{ color: "#3b82f6" }}>Business Leader</span>
          </p>

          <p style={{ fontSize: "1.2rem", lineHeight: "1.8", color: "#e2e8f0" }}>
            A focused BBA student building the mindset, systems, and execution capacity
            required to become a high-impact entrepreneur. I believe in strategic clarity,
            disciplined action, and long-term value creation.
          </p>
        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      <section style={{ padding: "120px 20px", maxWidth: "1000px", margin: "auto" }}>
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ fontSize: "2.8rem", marginBottom: "40px", textAlign: "center" }}
        >
          About Me
        </motion.h2>

        <p style={{ color: "#cbd5e1", fontSize: "1.15rem", lineHeight: "1.9", marginBottom: "25px" }}>
          I am currently pursuing BBA with a clear and structured long-term vision —
          to build scalable, sustainable, and financially disciplined ventures.
          My journey is driven by learning, system-building, and real-world application.
        </p>

        <p style={{ color: "#cbd5e1", fontSize: "1.15rem", lineHeight: "1.9" }}>
          I continuously work on improving my understanding of market research,
          branding psychology, cost management, operational execution, and strategic planning.
          My goal is not just to start businesses, but to lead them effectively.
        </p>
      </section>

      {/* STRENGTHS */}
      <section style={{ padding: "100px 20px", backgroundColor: "#111827" }}>
        <h2 style={{ textAlign: "center", fontSize: "2.8rem", marginBottom: "60px" }}>
          Core Strength Areas
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "35px",
            maxWidth: "1100px",
            margin: "auto"
          }}
        >
          {[
            "Strategic Business Planning & Market Positioning",
            "Brand Development & Value Perception Building",
            "Startup Model Research & Scalability Analysis",
            "Execution Discipline & Operational Structure",
            "Financial Awareness, Budgeting & Cost Control",
            "Leadership Growth & Long-Term Vision Orientation"
          ].map((item, index) => (
            <div
              key={index}
              style={{
                backgroundColor: "#1e293b",
                padding: "50px 25px",
                borderRadius: "16px",
                textAlign: "center",
                transition: "all 0.3s ease",
                cursor: "pointer"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-12px)";
                e.currentTarget.style.boxShadow =
                  "0 25px 50px rgba(59,130,246,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0px)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section style={{ padding: "120px 20px", maxWidth: "1000px", margin: "auto" }}>
        <h2 style={{ fontSize: "2.8rem", marginBottom: "40px", textAlign: "center" }}>
          Current Ventures & Business Concepts
        </h2>

        <p style={{ color: "#cbd5e1", lineHeight: "1.9", fontSize: "1.15rem", marginBottom: "20px" }}>
          <strong>Rent & Repeat:</strong> A fashion rental startup concept targeting Tier 2 & Tier 3 cities,
          focused on affordability, accessibility, and scalable supply-chain execution.
        </p>

        <p style={{ color: "#cbd5e1", lineHeight: "1.9", fontSize: "1.15rem", marginBottom: "20px" }}>
          <strong>Loop & Soal:</strong> A premium footwear brand concept designed around modern aesthetics,
          strong brand positioning, and high-perceived value product strategy.
        </p>

        <p style={{ color: "#cbd5e1", lineHeight: "1.9", fontSize: "1.15rem" }}>
          <strong>AnnDaata Mart:</strong> A grocery expansion vision beginning with essential products,
          built around trust, supply chain efficiency, and long-term brand equity.
        </p>
      </section>

      {/* CONTACT */}
      <section style={{ padding: "100px 20px", backgroundColor: "#111827", textAlign: "center" }}>
        <h2 style={{ fontSize: "2.5rem", marginBottom: "30px" }}>
          Let’s Connect
        </h2>

        <p style={{ fontSize: "1.1rem", marginBottom: "10px" }}>
          Email: thedeepu252140@gmail.com
        </p>

        <p style={{ fontSize: "1.1rem" }}>
          Phone: 6206898313
        </p>
      </section>

    </div>
  );
}