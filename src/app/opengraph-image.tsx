import { ImageResponse } from "next/og";

export const alt =
  "Suporte In Tech — Criação de Sites, Desenvolvimento de Software, Cloud, MCPs & Automações com IA";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

// Official B2 SIT 37-dot connected mark coordinates (1080x1080 lattice scaled to 112x52 viewBox)
const B2_DOTS: Array<[number, number, boolean?]> = [
  [218, 402], [264, 402], [310, 402], [356, 402],
  [172, 448], [172, 494],
  [218, 540], [264, 540], [310, 540],
  [356, 586], [356, 632],
  [172, 632],
  [218, 678], [264, 678], [310, 678],
  [494, 402], [540, 402], [586, 402],
  [540, 448], [540, 494], [540, 540], [540, 586], [540, 632],
  [494, 678], [540, 678], [586, 678],
  [724, 402], [770, 402], [816, 402], [862, 402],
  [908, 402, true],
  [816, 448], [816, 494], [816, 540], [816, 586], [816, 632], [816, 678],
];

const B2_LINKS: Array<[number, number, number, number]> = [
  [218, 402, 356, 402], [172, 448, 172, 494], [218, 540, 310, 540], [356, 586, 356, 632], [218, 678, 310, 678],
  [494, 402, 586, 402], [540, 402, 540, 678], [494, 678, 586, 678],
  [724, 402, 908, 402], [816, 402, 816, 678],
];

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090B",
          backgroundImage:
            "radial-gradient(circle at 80% 35%, rgba(250, 250, 250, 0.08) 0%, rgba(9, 9, 11, 0) 60%)",
          padding: "64px 76px",
          color: "#FAFAFA",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Row: Official B2 Brand Mark */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "20px",
            }}
          >
            <svg width="106" height="44" viewBox="148 378 784 324" fill="none">
              {B2_LINKS.map(([x1, y1, x2, y2], idx) => (
                <line
                  key={`l-${idx}`}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#71717A"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
              ))}
              {B2_DOTS.map(([cx, cy, isYellow], idx) => (
                <circle
                  key={`d-${idx}`}
                  cx={cx}
                  cy={cy}
                  r="19.5"
                  fill={isYellow ? "#FFE02A" : "#FFFFFF"}
                />
              ))}
            </svg>
            <div style={{ width: "2px", height: "32px", backgroundColor: "#3F3F46" }} />
            <span
              style={{
                fontSize: "26px",
                fontWeight: 700,
                letterSpacing: "0.02em",
                color: "#FAFAFA",
              }}
            >
              SUPORTE IN TECH
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              color: "#A1A1AA",
              fontSize: "16px",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            ENGENHARIA B2B
          </div>
        </div>

        {/* Center Content: Headline & Description */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "22px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              width: "56px",
              height: "5px",
              borderRadius: "999px",
              backgroundColor: "#FFE02A",
            }}
          />
          <div
            style={{
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.035em",
              color: "#FAFAFA",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Da infraestrutura à tela,</span>
            <span style={{ color: "#D4D4D8" }}>nós construímos o futuro.</span>
          </div>
          <div
            style={{
              fontSize: "24px",
              lineHeight: 1.45,
              color: "#A1A1AA",
              maxWidth: "880px",
              fontWeight: 400,
            }}
          >
            Cloud computing, desenvolvimento de software e web, criação de MCPs
            e automações com IA sob uma única engenharia.
          </div>
        </div>

        {/* Bottom Row: 4 Pillars & Official Domain (no exposed phone number) */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #27272A",
            paddingTop: "28px",
            width: "100%",
            fontSize: "16px",
            color: "#D4D4D8",
            fontWeight: 500,
          }}
        >
          <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
            <span>Cloud Computing</span>
            <span style={{ color: "#52525B" }}>•</span>
            <span>Software & Web</span>
            <span style={{ color: "#52525B" }}>•</span>
            <span>MCPs & Agentes IA</span>
            <span style={{ color: "#52525B" }}>•</span>
            <span>Automações com IA</span>
          </div>
          <div style={{ color: "#FFE02A", fontWeight: 700, fontSize: "18px" }}>
            suporteintech.com.br
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
