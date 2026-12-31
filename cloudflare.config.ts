import { bindings, defineConfig } from 'cf/config';

/**
 * Wrangler environments are selected through ctx.mode and the cf --mode flag.
 * @see https://developers.cloudflare.com/workers/wrangler/environments/
 */

export default defineConfig((ctx) => {
  switch (ctx.mode) {
    case 'staging': {
      return {
        worker: {
          name: 'umaxica-apps-edge-jump-staging',
          compatibilityDate: '2026-05-26',
          compatibilityFlags: ['nodejs_compat'],
          entrypoint: 'src/cloudflare.ts',
          workersDev: false,
          observability: {
            enabled: true,
            headSamplingRate: 1,
            redactQueryString: true,
            logs: {
              enabled: true,
              headSamplingRate: 0.1,
              invocationLogs: true,
              persist: true,
            },
            traces: {
              enabled: true,
              headSamplingRate: 0.02,
              persist: true,
            },
            issues: {
              enabled: true,
            },
          },
          assets: {
            notFoundHandling: '404-page',
            runWorkerFirst: ['/*', '!/favicon.ico'],
          },
          env: {
            UMAXICA_JUMP_ENVIRONMENT: bindings.text('staging'),
            'UMAXICA-APPS-EDGE-JUMP-VERSION': bindings.versionMetadata(),
            JUMP_RATE_LIMITER: bindings.rateLimit({
              namespace: '520901',
              simple: {
                limit: 600,
                period: 60,
              },
            }),
            ASSETS: bindings.assets(),
          },
        },
      };
    }
    // Development: the logged-in operator account, jump.gravice.net. Independent signing key
    // (UMAXICA_JUMP_PRIVATE_KEY_PEM secret, kid and public JWKS); never reuse
    // the staging or production key.
    case 'development': {
      return {
        worker: {
          name: 'umaxica-apps-edge-jump',
          compatibilityDate: '2026-05-26',
          compatibilityFlags: ['nodejs_compat'],
          entrypoint: 'src/cloudflare.ts',
          workersDev: false,
          observability: {
            enabled: true,
            headSamplingRate: 1,
            redactQueryString: true,
            logs: {
              enabled: true,
              headSamplingRate: 0.1,
              invocationLogs: true,
              persist: true,
            },
            traces: {
              enabled: true,
              headSamplingRate: 0.02,
              persist: true,
            },
            issues: {
              enabled: true,
            },
          },
          assets: {
            notFoundHandling: '404-page',
            runWorkerFirst: ['/*', '!/favicon.ico'],
          },
          domains: ['jump.gravice.net'],
          env: {
            UMAXICA_JUMP_ENVIRONMENT: bindings.text('development'),
            UMAXICA_JUMP_ORIGIN: bindings.text('https://jump.gravice.net'),
            // Signing material is Worker secrets, installed by
            // `pnpm run keys:provision -- development` on the operator PC.
            UMAXICA_JUMP_PRIVATE_KEY_PEM: bindings.secret(),
            UMAXICA_JUMP_PRIVATE_KEY_KID: bindings.secret(),
            UMAXICA_JUMP_PUBLIC_JWKS: bindings.secret(),
            'UMAXICA-APPS-EDGE-JUMP-VERSION': bindings.versionMetadata(),
            JUMP_RATE_LIMITER: bindings.rateLimit({
              namespace: '520902',
              simple: {
                limit: 600,
                period: 60,
              },
            }),
            ASSETS: bindings.assets(),
          },
        },
      };
    }
    default: {
      return {
        worker: {
          name: 'umaxica-apps-edge-jump',
          compatibilityDate: '2026-05-26',
          compatibilityFlags: ['nodejs_compat'],
          entrypoint: 'src/cloudflare.ts',
          workersDev: false,
          observability: {
            enabled: true,
            headSamplingRate: 1,
            redactQueryString: true,
            logs: {
              enabled: true,
              headSamplingRate: 1,
              invocationLogs: true,
              persist: true,
            },
            traces: {
              enabled: true,
              headSamplingRate: 0.02,
              persist: true,
            },
            issues: {
              enabled: true,
            },
          },
          assets: {
            notFoundHandling: '404-page',
            runWorkerFirst: ['/*', '!/favicon.ico'],
          },
          domains: ['jump.umaxica.net'],
          env: {
            UMAXICA_JUMP_ENVIRONMENT: bindings.text('production'),
            UMAXICA_JUMP_ORIGIN: bindings.text('https://jump.umaxica.net'),
            'UMAXICA-APPS-EDGE-JUMP-VERSION': bindings.versionMetadata(),
            JUMP_RATE_LIMITER: bindings.rateLimit({
              namespace: '520900',
              simple: {
                limit: 600,
                period: 60,
              },
            }),
            ASSETS: bindings.assets(),
          },
        },
      };
    }
  }
});
