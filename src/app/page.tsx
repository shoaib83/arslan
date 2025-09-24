 export default function Home() {
  return (
    <main
      style={{
        fontFamily: "Arial, sans-serif",
        background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
        color: "#fff",
        minHeight: "100vh",
        padding: "40px",
      }}
    >
      {/* Header */}
      <header style={{ textAlign: "center", marginBottom: "60px" }}>
        <h1 style={{ fontSize: "50px", fontWeight: "bold" }}>
          🚀 Welcome to Shoaib Business Solutions
        </h1>
        <p style={{ fontSize: "20px", marginTop: "10px" }}>
          Empowering Your Ideas into Reality with Modern Business Strategies
        </p>
      </header>

      {/* Services Section */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "25px",
          marginBottom: "60px",
        }}
      >
        <div
          style={{
            background: "#ffffff22",
            padding: "25px",
            borderRadius: "15px",
            textAlign: "center",
          }}
        >
          <h2>📊 Business Growth</h2>
          <p>
            We provide strategies and tools to take your business to the next
            level.
          </p>
        </div>
        <div
          style={{
            background: "#ffffff22",
            padding: "25px",
            borderRadius: "15px",
            textAlign: "center",
          }}
        >
          <h2>💻 Digital Solutions</h2>
          <p>
            From websites to apps, we deliver digital solutions that drive
            success.
          </p>
        </div>
        <div
          style={{
            background: "#ffffff22",
            padding: "25px",
            borderRadius: "15px",
            textAlign: "center",
          }}
        >
          <h2>🤝 Consultancy</h2>
          <p>
            Expert advice to help you make the right business decisions with
            confidence.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section
        style={{
          background: "#ffffff11",
          padding: "40px",
          borderRadius: "20px",
          marginBottom: "60px",
        }}
      >
        <h2 style={{ fontSize: "30px", marginBottom: "15px" }}>About Us</h2>
        <p style={{ fontSize: "18px", lineHeight: "1.6" }}>
          Shoaib Business Solutions is a modern consultancy and digital
          innovation company. We help startups and enterprises grow with the
          latest strategies, tools, and technologies.
        </p>
      </section>

      {/* Contact Section */}
      <section style={{ textAlign: "center", marginBottom: "60px" }}>
        <h2 style={{ fontSize: "30px", marginBottom: "15px" }}>📞 Contact Us</h2>
        <p style={{ fontSize: "18px" }}>
          Email: info@shoaiBBusiness.com | Phone: +92 300 1234567
        </p>
        <button
          style={{
            marginTop: "20px",
            padding: "12px 24px",
            fontSize: "18px",
            borderRadius: "10px",
            border: "none",
            cursor: "pointer",
            background: "#00f2fe",
            color: "#000",
            fontWeight: "bold",
          }}
        >
          Get a Free Consultation
        </button>
      </section>

      {/* Footer */}
      <footer
        style={{
          textAlign: "center",
          fontSize: "14px",
          opacity: 0.7,
          marginTop: "40px",
        }}
      >
        © 2025 Shoaib Business Solutions. All rights reserved.
      </footer>
    </main>
  );
}
