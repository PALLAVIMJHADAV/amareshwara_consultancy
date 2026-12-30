import { ImageResponse } from "next/og";
import { SITE } from "@/lib/data/site";

export const alt = `${SITE.brand.name} — ${SITE.brand.tagline}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "linear-gradient(135deg, #07193a 0%, #0a224e 58%, #0f2c59 100%)",
          color: "#ffffff",
          borderBottom: "14px solid #d4af37",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top brand bar */}
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              width: "68px",
              height: "68px",
              borderRadius: "14px",
              background: "#0f2c59",
              border: "3px solid #d4af37",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "34px",
              fontWeight: 800,
              color: "#f3c623",
            }}
          >
            A
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontSize: "30px",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "#ffffff",
              }}
            >
              {SITE.brand.name}
            </span>
            <span
              style={{
                fontSize: "18px",
                fontWeight: 600,
                letterSpacing: "0.14em",
                color: "#f3c623",
                textTransform: "uppercase",
              }}
            >
              {SITE.brand.locationBadge}
            </span>
          </div>
        </div>

        {/* Center headline */}
        <div style={{ display: "flex", flexDirection: "column", maxWidth: "980px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "58px",
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
              color: "#ffffff",
            }}
          >
            <span>Clear Guidance for Every Tax,</span>
            <span style={{ display: "flex", gap: "14px" }}>
              <span>Business &amp;</span>
              <span style={{ color: "#f3c623" }}>Financial Milestone</span>
            </span>
          </div>
          <div
            style={{
              marginTop: "22px",
              fontSize: "24px",
              color: "#cbd5e1",
              lineHeight: 1.4,
            }}
          >
            Income Tax &middot; GST &middot; Accounting &middot; Loans &middot;
            Insurance &middot; Legal Registrations
          </div>
        </div>

        {/* Footer contact strip */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.18)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#e2e8f0",
          }}
        >
          <span style={{ color: "#f3c623", fontWeight: 700 }}>
            Led by {SITE.brand.founder}
          </span>
          <span>{SITE.contact.phoneDisplay}</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
