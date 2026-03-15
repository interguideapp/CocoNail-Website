import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "#FDF6F0",
          50: "#FFFBF8",
          100: "#FDF6F0",
          200: "#FAE8D8",
          300: "#F5D3BC",
        },
        rosegold: {
          DEFAULT: "#C8956C",
          light: "#E8C4A8",
          dark: "#A8724A",
        },
        blush: {
          DEFAULT: "#E8B4B8",
          light: "#F5D5D8",
          dark: "#C88A90",
        },
        gold: {
          DEFAULT: "#D4AF37",
          light: "#E8CC6A",
          dark: "#B8941E",
        },
        warmgray: "#8A7067",
        darktext: "#2D2D2D",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        display: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "cream-gradient": "linear-gradient(135deg, #FDF6F0 0%, #FFF0E8 50%, #FDF6F0 100%)",
        "rosegold-gradient": "linear-gradient(135deg, #C8956C 0%, #E8B4B8 100%)",
        "gold-shimmer": "linear-gradient(90deg, #D4AF37 0%, #F5E17A 50%, #D4AF37 100%)",
      },
      animation: {
        "float-slow": "float 6s ease-in-out infinite",
        "float-medium": "float 4s ease-in-out infinite",
        "shimmer": "shimmer 2.5s linear infinite",
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "sparkle": "sparkle 1.5s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        sparkle: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.5", transform: "scale(0.8)" },
        },
      },
      boxShadow: {
        "rose": "0 4px 24px rgba(200, 149, 108, 0.2)",
        "rose-lg": "0 8px 40px rgba(200, 149, 108, 0.3)",
        "gold": "0 4px 24px rgba(212, 175, 55, 0.25)",
        "glass": "0 8px 32px rgba(200, 149, 108, 0.12)",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
