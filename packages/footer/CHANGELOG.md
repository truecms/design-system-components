@truecms/footer CHANGELOG

## 5.0.2

### Patch Changes

- Refresh security dependencies and rebuild component distributions with the updated toolchain.
- Updated dependencies
  - @truecms/core@6.0.2

## 5.0.1

### Patch Changes

- Updated dependencies
  - @truecms/core@6.0.1

## 5.0.0

### Major Changes

- Major release for modern-stack migration and upstream package refactoring baseline.

### Patch Changes

- Updated dependencies
  - @truecms/core@6.0.0

## 4.0.2

### Patch Changes

- 66289be: Initial @truecms publish: enable GHA fallback and stage a minimal patch bump across all public packages to produce a release plan for a `latest` publication.
- Updated dependencies [66289be]
  - @truecms/core@5.0.2

## 4.0.1

### Patch Changes

- ba15a33: Migrates the Design System from @govau to @truecms and standardises on Node.js 22+ with pnpm/Corepack across the workspace. All packages are re-scoped and released as new majors, dependencies refreshed to resolve known vulnerabilities (npm audit: 0), Pancake tooling ported to @truecms, and CI/CD moved from CircleCI to GitHub Actions with pnpm-enabled Cloudflare Pages. We added/validated tests (Jest, Pa11y), bundle-parity and performance checks, and documented Drupal 11 compatibility. This is an intentional major for scope/engines changes; no intentional breaking API or CSS changes beyond the package scope. Consumers must update imports from @govau/_ to @truecms/_ and run on Node 22+.
- Updated dependencies [ba15a33]
  - @truecms/core@5.0.1

## 4.0.0

### Major Changes

- 7f941cd: Document stewardship responsibilities under the TrueCMS organisation, lock the Node 22 baseline into the governance docs, and ship bundle parity plus dry-run release safeguards so Drupal 11 users and npm consumers remain supported.

### Patch Changes

- Updated dependencies [7f941cd]
  - # @truecms/core@5.0.0

> Part of the [TrueCMS design system components](https://github.com/truecms/design-system-components/) ecosystem.

## Contents

- [Versions](#install)
- [Release History](#release-history)

---

## Versions

- [v5.0.1 - Patch release: security dependency updates and CI hardening (2026.05.31)](#v501)
- [v5.0.0 - Major release: removed legacy Pancake build coupling (postinstall hook, pancake config, @truecms/pancake* dependencies)](#v500)
- [v4.0.0 - 7f941cd: Document stewardship responsibilities under the TrueCMS organisation, lock the Node 22 baseline into the governance docs, and ship bundle parity plus dry-run release safeguards so Drupal 11 users and npm consumers remain supported.](#v400)
- [v3.0.6 - Update core package dependency to use the latest version](#v306)
- [v3.0.5 - Remove --save-dev flag from readme instructions](#v305)
- [v3.0.4 - Removed word `navigation` from aria label in `<nav>` element](#v304)
- [v3.0.3 - Removed unused `Fragment` React import](#v303)
- [v3.0.2 - Removed uikit references](#v302)
- [v3.0.1 - Placed the `au-footer__end` inside a `row` and `col-sm-12`](#v301)
- [v3.0.0 - `.au-footer-end` no longer needs to follow `.au-footer-navigation`](#v300)
- [v2.1.9 - Add `role="contentinfo"` attribute on footer](#v219)
- [v2.1.8 - Remove `role="contentinfo"` attribute on footer](#v218)
- [v2.1.7 - Added an aria-label attribute to the nav element](#v217)
- [v2.1.6 - Update dependencies](#v216)
- [v2.1.5 - Removing web pack dev server, updating dependencies](#v215)
- [v2.1.4 - Fixed build scripts for Windows](#v214)
- [v2.1.3 - Replace node-sass with sass](#v213)
- [v2.1.2 - Change npm run watch browser-sync location](#v212)
- [v2.1.1 - Update dependencies](#v211)
- [v2.1.0 - Allow footer end to not be a `nav` element](#v210)
- [v2.0.2 - Change homepage link](#v202)
- [v2.0.1 - Fix dependencies](#v201)
- [v2.0.0 - Change to focus colour and border/muted color mix](#v200)
- [v1.0.0 - Moved to AU namespace, added new color themes and spacing](#v100)
- [v0.3.0 - Added pancake-react plugin, ES5 main file](#v030)
- [v0.2.0 - Added react component](#v020)
- [v0.1.0 - 💥 Initial version](#v010)

---

## Release History

### v5.0.1

- Patch release: security dependency updates and CI hardening (2026.05.31).

### v5.0.0

- Major release: removed legacy Pancake build coupling (postinstall hook, pancake config, and @truecms/pancake* dependency declarations); Node 22 / pnpm 9 baseline.

### v4.0.0

- 7f941cd: Document stewardship responsibilities under the TrueCMS organisation, lock the Node 22 baseline into the governance docs, and ship bundle parity plus dry-run release safeguards so Drupal 11 users and npm consumers remain supported.
- Updated dependencies [7f941cd]
- # @truecms/core@5.0.0

### v3.0.6

- Update core package dependency to use the latest version

### v3.0.5

- Remove --save-dev flag from readme instructions

### v3.0.4

- Removed word `navigation` from `aria-label` in `<nav>` element

### v3.0.3

- Removed unused `Fragment` React import

### v3.0.2

- Removed uikit references

### v3.0.1

- Placed the `au-footer__end` inside a `row` and `col-sm-12`

### v3.0.0

- `.au-footer-end` no longer needs to follow `.au-footer-navigation`

### v2.1.9

- Add `role="contentinfo"` attribute on footer

### v2.1.8

- Remove `role="contentinfo"` attribute on footer

### v2.1.7

- Added an aria-label attribute to the nav element

### v2.1.6

- Update dependencies

### v2.1.5

- Removing web pack dev server, updating dependencies

### v2.1.4

- Fixed build scripts for Windows

### v2.1.3

- Replace node-sass with sass

### v2.1.2

- Change npm run watch browser-sync location

### v2.1.1

- Update dependencies

### v2.1.0

- Allow footerEnd to not be a `nav` element

### v2.0.2

- Change homepage link

### v2.0.1

- Fixed dependencies

### v2.0.0

- Bumped core version which changed to focus color and border/muted color mix

### v1.0.0

- Moved to AU namespace
- Added new color themes with dark and alt variants
- Added a new 4px based spacing system via line-height

### v0.3.0

- Added pancake-react plugin
- Added transpiled react ES5 file as main entry file for `package.json`
- Added compiled css file that is automatically imported by ES5 react file

### v0.2.0

- Added react component

### v0.1.0

- 💥 Initial version

**[⬆ back to top](#contents)**

# };
