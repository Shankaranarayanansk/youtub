import React from "react";

export default function App() {
  const videos = [
    {
      id: "52YKZV_Qj3o",
      title: "Video 1",
      url: "https://www.youtube.com/embed/52YKZV_Qj3o"
    },
    {
      id: "O27OzPWME1Y",
      title: "Video 2",
      url: "https://www.youtube.com/embed/O27OzPWME1Y"
    },
    {
      id: "7d0c_CaHgEc",
      title: "Video 3",
      url: "https://www.youtube.com/embed/7d0c_CaHgEc"
    },
    {
      id: "Jl9OKQ92SJU",
      title: "Video 4",
      url: "https://www.youtube.com/embed/Jl9OKQ92SJU"
    }
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      padding: "40px 20px",
      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto"
      }}>
        <h1 style={{
          textAlign: "center",
          color: "white",
          fontSize: "42px",
          fontWeight: "800",
          marginBottom: "50px",
          textShadow: "0 2px 10px rgba(0,0,0,0.2)",
          letterSpacing: "-0.5px"
        }}>
          2 × 2 Video Grid
        </h1>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "30px",
          marginBottom: "40px"
        }}>
          {videos.map((video) => (
            <div
              key={video.id}
              style={{
                background: "white",
                borderRadius: "16px",
                overflow: "hidden",
                boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                cursor: "pointer",
                transform: "translateY(0)"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.boxShadow = "0 20px 60px rgba(0,0,0,0.25)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 10px 40px rgba(0,0,0,0.15)";
              }}
            >
              <div style={{
                position: "relative",
                width: "100%",
                paddingBottom: "56.25%",
                background: "#000",
                overflow: "hidden"
              }}>
                <iframe
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    border: "none"
                  }}
                  src={video.url}
                  title={video.title}
                  allowFullScreen
                />
              </div>
              <h2 style={{
                fontSize: "18px",
                fontWeight: "600",
                padding: "20px",
                margin: 0,
                color: "#1a202c",
                borderTop: "1px solid #e2e8f0"
              }}>
                {video.title}
              </h2>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          h1 {
            font-size: 28px !important;
            margin-bottom: 30px !important;
          }
          div[style*="grid-template-columns: repeat(2"] {
            grid-template-columns: 1fr !important;
            gap: 20px !important;
          }
        }
      `}</style>
    </div>
  );
}