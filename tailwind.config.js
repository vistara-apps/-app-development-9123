/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(210 40% 96.1%)",
        muted: "hsl(210 40% 96.1%)",
        accent: "hsl(220 89.8% 46.1%)",
        primary: "hsl(220 89.8% 46.1%)",
        surface: "hsl(0 0% 100%)",
        destructive: "hsl(0 72% 40%)",
        border: "hsl(214.3 31.8% 91.4%)",
        input: "hsl(214.3 31.8% 91.4%)",
        ring: "hsl(222.2 84% 4.9%)",
        foreground: "hsl(222.2 84% 4.9%)",
        muted_foreground: "hsl(215.4 16.3% 46.9%)",
        accent_foreground: "hsl(210 40% 98%)",
        primary_foreground: "hsl(210 40% 98%)",
        destructive_foreground: "hsl(210 40% 98%)",
      },
      borderRadius: {
        lg: "16px",
        md: "10px",
        sm: "6px",
      },
      spacing: {
        lg: "20px",
        md: "12px",
        sm: "8px",
      },
      boxShadow: {
        card: "0 4px 12px hsla(0,0%,0%,0.1)",
      },
      animation: {
        "fade-in": "fadeIn 250ms cubic-bezier(0.22,1,0.36,1)",
        "slide-up": "slideUp 250ms cubic-bezier(0.22,1,0.36,1)",
        "pulse-glow": "pulseGlow 2s cubic-bezier(0.22,1,0.36,1) infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
      },
    },
  },
  plugins: [],
}