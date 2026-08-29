/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    screens: {
      xs: "420px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1440px",
    },
    container: {
      center: true,
      padding: { DEFAULT: "1rem", sm: "1.5rem", lg: "2rem" },
    },
    extend: {
      colors: {
        // Dark, moody rose tints — used for tinted hover/selected states, badges, hero glow
        blush: {
          50: "#241419",
          100: "#33191F",
          200: "#452029",
          300: "#5C2C38",
          400: "#824153",
          500: "#A85567",
          600: "#C97D8C",
        },
        // Warm dark neutrals — section backgrounds & hairline borders
        beige: {
          50: "#1A1411",
          100: "#241C17",
          200: "#3A2E26",
          300: "#5C4B3E",
          400: "#8C7660",
        },
        // Page background (near-black warm dark)
        onyx: "#120E0C",
        // Elevated card / surface background
        surface: {
          DEFAULT: "#1E1712",
          2: "#261D17",
        },
        // Off-white, used for text on dark surfaces
        ivory: "#F7EFE7",
        rosegold: {
          DEFAULT: "#C68A93",
          dark: "#B76E79",
          light: "#DDB0B7",
        },
        // Kept dark — used for buttons, footer, header bar (already reads as "dark" UI)
        charcoal: {
          DEFAULT: "#2C221C",
          soft: "#3C2F27",
          light: "#54443A",
        },
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", "Georgia", "serif"],
        sans: ["'Manrope'", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
      },
      boxShadow: {
        soft: "0 4px 24px -4px rgba(0, 0, 0, 0.55)",
        card: "0 8px 30px -8px rgba(0, 0, 0, 0.65)",
        lift: "0 20px 50px -12px rgba(0, 0, 0, 0.75), 0 0 0 1px rgba(255,255,255,0.04)",
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: 0, transform: "translateY(16px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" },
        },
        slideInRight: {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0)" },
        },
        popIn: {
          "0%": { opacity: 0, transform: "scale(0.9)" },
          "100%": { opacity: 1, transform: "scale(1)" },
        },
      },
      animation: {
        fadeInUp: "fadeInUp 0.7s ease forwards",
        fadeIn: "fadeIn 0.5s ease forwards",
        shimmer: "shimmer 1.6s infinite linear",
        slideInRight: "slideInRight 0.35s ease forwards",
        popIn: "popIn 0.25s ease forwards",
      },
    },
  },
  plugins: [],
};
