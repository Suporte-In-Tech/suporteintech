import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt =
  "Suporte In Tech — Criação de Sites, Desenvolvimento de Software, Cloud, MCPs & Automações com IA";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

const logoData = await readFile(
  join(process.cwd(), "public/logo-completa-dark.png"),
  "base64"
);
const logoSrc = `data:image/png;base64,${logoData}`;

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
        {/* Top Row: Official B2 Inline Wordmark */}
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
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoSrc}
              width={260}
              height={60}
              alt="Suporte In Tech"
            />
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
