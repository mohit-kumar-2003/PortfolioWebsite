import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bgMain: "#f8f9ff",
        bgCard: "#ffffff",
        bgCardHover: "#f5f3ff",
        bgSecondary: "#eef2ff",
        borderLight: "rgba(124, 58, 237, 0.12)",
        borderLightHover: "rgba(124, 58, 237, 0.35)",
        accentPurple: "#6d28d9",
        accentPurpleLight: "#7c3aed",
        accentViolet: "#6366f1",
        textPrimary: "#0f172a",
        textSecondary: "#475569",
        textMuted: "#64748b",
      },
      fontFamily: {
        heading: ["Outfit", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      backgroundImage: {
        "gradient-purple": "linear-gradient(135deg, #6d28d9 0%, #6366f1 100%)",
        "gradient-purple-light": "linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)",
        "gradient-text": "linear-gradient(135deg, #0f172a 0%, #6d28d9 60%, #6366f1 100%)",
        "gradient-card": "linear-gradient(135deg, #ffffff 0%, #f5f3ff 100%)",
      },
      boxShadow: {
        brandCard: "0 20px 40px -15px rgba(109, 40, 217, 0.08)",
        brandGlow: "0 10px 30px rgba(109, 40, 217, 0.2)",
        purpleRing: "0 0 0 12px rgba(124, 58, 237, 0.15), 0 0 0 24px rgba(124, 58, 237, 0.08)",
      },
    },
  },
  plugins: [],
};
export default config;
