module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Deep forest trust, adventure confidence
        primary: {
          DEFAULT: "#2D5A27", // custom forest green
          50: "#F0F7EF", // very light forest
          100: "#D4E8D1", // light forest
          200: "#A9D1A3", // medium light forest
          300: "#7EBA75", // medium forest
          400: "#53A347", // medium dark forest
          500: "#2D5A27", // base forest
          600: "#245119", // dark forest
          700: "#1B480B", // darker forest
          800: "#123F00", // very dark forest
          900: "#0A3600", // deepest forest
        },
        // Secondary Colors - Warm earth connection, authentic grounding
        secondary: {
          DEFAULT: "#8B4513", // saddle brown
          50: "#F7F1ED", // very light brown
          100: "#EDE0D4", // light brown
          200: "#DBC1A9", // medium light brown
          300: "#C9A27E", // medium brown
          400: "#B78353", // medium dark brown
          500: "#8B4513", // base brown
          600: "#7A3A0F", // dark brown
          700: "#692F0B", // darker brown
          800: "#582407", // very dark brown
          900: "#471903", // deepest brown
        },
        // Accent Colors - Sunset inspiration, action moments
        accent: {
          DEFAULT: "#FF6B35", // orange red
          50: "#FFF4F1", // very light orange
          100: "#FFE4DB", // light orange
          200: "#FFC9B7", // medium light orange
          300: "#FFAE93", // medium orange
          400: "#FF8C64", // medium dark orange
          500: "#FF6B35", // base orange
          600: "#E55A2B", // dark orange
          700: "#CC4921", // darker orange
          800: "#B23817", // very dark orange
          900: "#99270D", // deepest orange
        },
        // Background and Surface
        background: "#FEFEFE", // clean canvas
        surface: "#F8F6F3", // subtle warmth
        // Text Colors
        text: {
          primary: "#1A1A1A", // gray-900 equivalent
          secondary: "#666666", // gray-500 equivalent
        },
        // Status Colors
        success: {
          DEFAULT: "#4A7C59", // natural achievement green
          50: "#F0F7F2", // very light success
          100: "#D4E8DA", // light success
          200: "#A9D1B5", // medium light success
          300: "#7EBA90", // medium success
          400: "#53A36B", // medium dark success
          500: "#4A7C59", // base success
          600: "#3F6B4C", // dark success
          700: "#345A3F", // darker success
          800: "#294932", // very dark success
          900: "#1E3825", // deepest success
        },
        warning: {
          DEFAULT: "#D2691E", // chocolate orange
          50: "#FBF5F0", // very light warning
          100: "#F5E6D4", // light warning
          200: "#EBCDA9", // medium light warning
          300: "#E1B47E", // medium warning
          400: "#D79B53", // medium dark warning
          500: "#D2691E", // base warning
          600: "#B85A1A", // dark warning
          700: "#9E4B16", // darker warning
          800: "#843C12", // very dark warning
          900: "#6A2D0E", // deepest warning
        },
        error: {
          DEFAULT: "#B22222", // fire brick
          50: "#F9F0F0", // very light error
          100: "#F0D4D4", // light error
          200: "#E1A9A9", // medium light error
          300: "#D27E7E", // medium error
          400: "#C35353", // medium dark error
          500: "#B22222", // base error
          600: "#9B1D1D", // dark error
          700: "#841818", // darker error
          800: "#6D1313", // very dark error
          900: "#560E0E", // deepest error
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        display: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
        accent: ['Crimson Text', 'serif'],
      },
      fontWeight: {
        light: '300',
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      boxShadow: {
        'subtle': '0 4px 12px rgba(0, 0, 0, 0.1)',
        'card': '0 2px 8px rgba(0, 0, 0, 0.08)',
        'elevated': '0 8px 24px rgba(0, 0, 0, 0.12)',
      },
      transitionDuration: {
        '300': '300ms',
      },
      transitionTimingFunction: {
        'smooth': 'ease-out',
      },
      borderRadius: {
        'lg': '0.5rem',
        'xl': '0.75rem',
        '2xl': '1rem',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
    },
  },
  plugins: [],
}