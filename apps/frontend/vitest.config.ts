import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import tsconfigPaths from 'vite-tsconfig-paths';
import { defineConfig } from 'vitest/config';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';

export default defineConfig({
  plugins: [tsconfigPaths(), react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, './'),
    },
  },
  optimizeDeps: {
    include: ['@storybook/addon-vitest', '@storybook/nextjs-vite'],
    exclude: ['markdown-to-jsx'],
  },
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        '**/node_modules/**',
        '**/dist/**',
        '**/.storybook/**',
        '**/coverage/**',
        '**/*.stories.{ts,tsx}',
        '**/*.test.{ts,tsx}',
        '**/*.spec.{ts,tsx}',
      ],
    },
    projects: [
      // Regular unit tests
      {
        plugins: [tsconfigPaths(), react()],
        test: {
          name: 'unit',
          globals: true,
          environment: 'jsdom',
          include: ['**/*.{test,spec}.{ts,tsx}'],
          exclude: ['**/*.stories.{ts,tsx}', '**/node_modules/**'],
          typecheck: {
            enabled: true,
          },
        },
      },
      // Storybook tests
      {
        plugins: [
          tsconfigPaths(),
          react(),
          storybookTest({
            configDir: resolve(__dirname, '.storybook'),
          }),
        ],
        define: {
          global: 'globalThis',
        },
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            provider: 'playwright',
            headless: true,
            instances: [{ browser: 'chromium' }],
          },
          testTimeout: 60000,
          setupFiles: ['.storybook/vitest.setup.ts'],
          exclude: ['**/node_modules/**'],
        },
      },
    ],
  },
});
