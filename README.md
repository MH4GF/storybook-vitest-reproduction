# Storybook Vitest Browser Instance Bug Reproduction

This repository demonstrates a bug in Storybook 9.1.3 with addon-vitest when using Vitest 3's `browser.instances` configuration.

## Bug Description

When using the recommended `browser.instances` syntax in Vitest configuration with Storybook addon-vitest, the following error occurs:

```
Error: Cannot define a nested project for a chromium browser. The project name "storybook (chromium)" was already defined.
```

## Environment

- **OS**: macOS 14.6
- **Node.js**: 22.14.0  
- **npm**: 10.9.2
- **Storybook**: 9.1.3
- **@storybook/addon-vitest**: 9.1.3
- **vitest**: 3.0.9
- **@vitest/browser**: 3.2.4

## Reproduction Steps

1. Clone this repository
2. Install dependencies: `npm install`
3. Run tests: `npx vitest run`
4. Observe the error (if reproduced)

## Configuration

The problematic configuration is in `vitest.config.ts`:

```typescript
browser: {
  enabled: true,
  headless: true,
  provider: 'playwright',
  instances: [{ browser: 'chromium' }] // This causes the error
}
```

## Workaround

Replace the `instances` configuration with the deprecated `name` property:

```typescript
browser: {
  enabled: true,
  headless: true,
  provider: 'playwright',
  name: 'chromium' // Deprecated but works
}
```

## Related Issues

- [Storybook Issue #30363](https://github.com/storybookjs/storybook/issues/30363)
- [Storybook Issue #31624](https://github.com/storybookjs/storybook/issues/31624)

## Root Cause

The `@storybook/addon-vitest` plugin internally creates a project with name pattern `storybook:${configDir}`, and when Vitest 3's `browser.instances` is used, it generates a nested project named `storybook (chromium)` which conflicts with the plugin's internal naming scheme.

---

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app) and configured with Storybook for component testing.