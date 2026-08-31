const config = {
  theme: {
    extend: {
      fontFamily: {
        title: ['var(--titleFont)'],
        body: ['var(--bodyFont)'],
        amp: ['var(--ampFont)'],
        system: ['var(--systemFont)'],
        mono: ['var(--monoFont)'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      colors: {
        brandgreen: 'var(--brand-green)',
      },
      // ... other customization
    },
  },
  // ...
};

export default config;
