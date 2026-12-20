import { defineConfig } from 'vite';
export default defineConfig({
  base: './',
  build: { outDir: 'docs' },
  plugins: [{
    name: 'relative-public-assets',
    transform(code, id) {
      if (id.includes('/src/') || id.includes('\\src\\')) {
        return { code: code.replaceAll("'/assets/", "import.meta.env.BASE_URL+'assets/"), map: null };
      }
    }
  }]
});
