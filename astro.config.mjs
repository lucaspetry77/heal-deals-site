// @ts-check
import { defineConfig } from 'astro/config';

// `site` fica sem definir até o domínio ser decidido (pendência proposital — ver CLAUDE.md)
export default defineConfig({
  output: 'static',
  devToolbar: { enabled: false },
});
