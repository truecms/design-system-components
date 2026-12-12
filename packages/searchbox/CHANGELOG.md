@truecms/searchbox CHANGELOG

## 2.0.3

### Patch Changes

- Refresh security dependencies and rebuild component distributions with the updated toolchain.
- Updated dependencies
  - @truecms/buttons@5.0.3
  - @truecms/core@6.0.2
  - @truecms/text-inputs@4.0.2

## 2.0.2

### Patch Changes

- Updated dependencies
  - @truecms/core@6.0.1
  - @truecms/text-inputs@4.0.1
  - @truecms/buttons@5.0.2

## 2.0.1

### Patch Changes

- Republish component packages with patched development dependencies after the Dependabot security updates.
- Updated dependencies
  - @truecms/buttons@5.0.1

## 2.0.0

### Major Changes

- Major release for modern-stack migration and upstream package refactoring baseline.

### Patch Changes

- Updated dependencies
  - @truecms/buttons@5.0.0
  - @truecms/core@6.0.0
  - @truecms/text-inputs@4.0.0

## 1.0.2

### Patch Changes

- 66289be: Initial @truecms publish: enable GHA fallback and stage a minimal patch bump across all public packages to produce a release plan for a `latest` publication.
- Updated dependencies [66289be]
  - @truecms/buttons@4.0.2
  - @truecms/core@5.0.2
  - @truecms/text-inputs@3.0.2

## 1.0.1

### Patch Changes

- ba15a33: Migrates the Design System from @govau to @truecms and standardises on Node.js 22+ with pnpm/Corepack across the workspace. All packages are re-scoped and released as new majors, dependencies refreshed to resolve known vulnerabilities (npm audit: 0), Pancake tooling ported to @truecms, and CI/CD moved from CircleCI to GitHub Actions with pnpm-enabled Cloudflare Pages. We added/validated tests (Jest, Pa11y), bundle-parity and performance checks, and documented Drupal 11 compatibility. This is an intentional major for scope/engines changes; no intentional breaking API or CSS changes beyond the package scope. Consumers must update imports from @govau/_ to @truecms/_ and run on Node 22+.
- Updated dependencies [ba15a33]
  - @truecms/buttons@4.0.1
  - @truecms/core@5.0.1
  - @truecms/text-inputs@3.0.1

## 1.0.0

### Major Changes

- 7f941cd: Document stewardship responsibilities under the TrueCMS organisation, lock the Node 22 baseline into the governance docs, and ship bundle parity plus dry-run release safeguards so Drupal 11 users and npm consumers remain supported.

### Patch Changes

- Updated dependencies [7f941cd]
  - @truecms/buttons@4.0.0
  - @truecms/core@5.0.0
  - # @truecms/text-inputs@3.0.0

> Part of the [TrueCMS design system components](https://github.com/truecms/design-system-components/) ecosystem.

## Contents

- [Versions](#install)
- [Release History](#release-history)

---

## Versions

- [v2.0.2 - Patch release: security dependency updates and CI hardening (2026.05.31)](#v202)
- [v2.0.0 - Major release: removed legacy Pancake build coupling (postinstall hook, pancake config, @truecms/pancake* dependencies)](#v200)
- [v1.0.0 - 7f941cd: Document stewardship responsibilities under the TrueCMS organisation, lock the Node 22 baseline into the governance docs, and ship bundle parity plus dry-run release safeguards so Drupal 11 users and npm consumers remain supported.](#v100)
- [v0.2.3 - Display search icon for XS breakpoint when responsive (Fix based on the new grid breakpoints)](#v023)
- [v0.2.2 - Increase size for icon](#v022)
- [v0.2.1 - Add styling for secondary buttons](#v021)
- [v0.2.0 - Update padding on button, fix JSdoc](#v020)
- [v0.1.0 - 💥 Initial version](#v010)

---

## Release History

### v2.0.2

- Patch release: security dependency updates and CI hardening (2026.05.31).

### v2.0.0

- Major release: removed legacy Pancake build coupling (postinstall hook, pancake config, and @truecms/pancake* dependency declarations); Node 22 / pnpm 9 baseline.

### v1.0.0

- 7f941cd: Document stewardship responsibilities under the TrueCMS organisation, lock the Node 22 baseline into the governance docs, and ship bundle parity plus dry-run release safeguards so Drupal 11 users and npm consumers remain supported.
- Updated dependencies [7f941cd]
- @truecms/buttons@4.0.0
- @truecms/core@5.0.0
- # @truecms/text-inputs@3.0.0

### v0.2.3

- Display search icon for XS breakpoint when responsive (Fix based on the new grid breakpoints)

### v0.2.2

- Increase size for icon

### v0.2.1

- Add styling for secondary buttons

### v0.2.0

- Update padding on button, fix JSdoc

### v0.1.0

- 💥 Initial version

**[⬆ back to top](#contents)**

# };
