import { defineWranglerConfig } from 'wrangler/experimental-config';

// Build settings for the Wrangler bundler used by `cf dev`, `cf build` and `cf deploy`.
// Worker settings live in cloudflare.config.ts.
export default defineWranglerConfig({
  assetsDirectory: './public',
  dev: {
    ip: '127.0.0.1',
    port: 5209,
  },
  types: {
    generate: false,
  },
});
