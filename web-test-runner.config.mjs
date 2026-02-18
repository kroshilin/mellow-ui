import { playwrightLauncher } from '@web/test-runner-playwright'

export default {
  files: 'src/**/*.test.ts',
  nodeResolve: true,
  plugins: [
    // esbuild plugin for TypeScript support
    {
      name: 'esbuild-ts',
      async transform(context) {
        if (context.path.endsWith('.ts')) {
          const { transform } = await import('esbuild')
          const result = await transform(context.body, {
            loader: 'ts',
            sourcemap: 'inline',
            tsconfigRaw: JSON.stringify({
              compilerOptions: {
                experimentalDecorators: true,
                useDefineForClassFields: false,
              },
            }),
          })
          return { body: result.code, headers: { 'content-type': 'application/javascript' } }
        }
      },
    },
  ],
  browsers: [playwrightLauncher({ product: 'chromium' })],
  coverageConfig: {
    report: true,
    reportDir: 'coverage',
    threshold: {
      statements: 80,
      branches: 80,
      functions: 80,
      lines: 80,
    },
  },
}
