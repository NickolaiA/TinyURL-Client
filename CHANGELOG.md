# Changelog

All notable changes to the HLab.TinyURL.Client project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

All changes in this section affect the Node.js client (`nodejs/`, `@hlab/tinyurl-client`).

### Security
- Resolved all actionable `npm audit` vulnerabilities in the four Node.js projects
  - Library: 26 → 5 findings; the remaining 5 are low-severity, dev-only `deepmerge`
    advisories with **no upstream patch available** (not shipped to package consumers)
  - All three examples: 0 vulnerabilities
  - Library runtime dependency (`axios`) is vulnerability-free
  - Added scoped `overrides` forcing patched transitive versions:
    `minimatch` ≥ 11.0.8 (DoS via globparts amplification) and `glob` ≥ 14.0.6
    (AbortSignal cancellation bypass) in dev/test toolchains only

### Changed
- **Upgraded to TypeScript 7** (library `6.0.3` → `7.0.2`, examples `5.9.3` → `7.0.2`)
  and modernized `tsconfig.json` (removed the `baseUrl` and `moduleResolution: "node"`
  options that TypeScript 7 removes)
- Replaced `ts-jest` with `@swc/jest` for test transpilation (`ts-jest` does not support
  TypeScript 7); type-checking is performed by `tsc` via `npm run build` and the new
  `npm run typecheck` script; test runs are ~5× faster
- Adopted the [TypeScript 7 side-by-side setup](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/#running-side-by-side-with-typescript-6.0)
  so ESLint keeps working: `typescript` now installs Microsoft's `@typescript/typescript6`
  compatibility package (TypeScript 6 compiler API required by `typescript-eslint`,
  see [typescript-eslint#10940](https://github.com/typescript-eslint/typescript-eslint/issues/10940)),
  while `@typescript/native` installs TypeScript 7 and remains the `tsc` binary
- Upgraded remaining npm dependencies (library: `jest` 29 → 30, `@types/jest` 30,
  `@types/node` 26, `globals`, `prettier`; examples: `@types/node` 26)
- Examples now run with `tsx` instead of `ts-node`/`ts-node-dev` (TypeScript 7 compatible)
- Added dedicated `tsconfig.json` files for each example (they previously inherited the
  library's compiler configuration)
- Formatted all library sources with Prettier (`npm run format:check` now passes)

### Fixed
- **ESM consumers**: `import { … } from '@hlab/tinyurl-client'` no longer fails at
  runtime; the ESM build now rewrites directory barrel imports (e.g. `./clients`) to
  fully-specified paths (`./clients/index.js`) and pins module types via scoped
  `package.json` files in `dist/cjs`/`dist/esm`
- Wrapped HTTP errors in `TinyURLClient` and `TinyUrlSimpleClient` now attach the
  original error via `Error.cause`, preserving the original stack/message
- Published package no longer includes test files in `dist/` (113 → 95 files);
  test sources are still type-checked via the new `npm run typecheck` script, which
  `prepublishOnly` runs alongside build and tests

## [1.0.4] - 2026-11-16

### Changed
- Upgraded test and tooling NuGet dependencies (no impact on library consumers)
  - `Microsoft.NET.Test.Sdk` 18.5.1 → 18.12.0
  - `xunit.runner.visualstudio` 3.1.5 → 4.0.1
  - `coverlet.collector` 10.0.1 → 10.1.1
  - `Moq` 4.20.72 → 4.21.0

### Fixed
- Assembly version now matches the package version (switched from `PackageVersion` to `Version`)

## [1.0.3] - 2026-05-24

### Changed
- Upgraded NuGet dependencies
  - `coverlet.collector` 6.0.4 → 10.0.1
  - `Microsoft.NET.Test.Sdk` 18.0.1 → 18.5.1

### Improved
- Migrated to [Central Package Management](https://learn.microsoft.com/nuget/consume-packages/central-package-management) via `Directory.Packages.props`
  - All NuGet package versions are now defined in a single root-level file
  - Individual `.csproj` files no longer specify `Version` on `PackageReference` elements

## [1.0.2] - 2025-12-13

### Changed
- Upgraded target framework from .NET 8.0 to .NET 10.0
  - Main library (`HLab.TinyURL.Client`)
  - Test project (`HLab.TinyURL.Client.Tests`)
  - Console examples (`TinyUrlConsoleExample`, `TinyUrlSimpleExample`)

## [1.0.1] - 2025-10-21

### Added
- New `TinyUrlSimpleExample` console application demonstrating basic URL shortening
  - Interactive console interface for testing `TinyUrlSimpleClient`
  - No authentication required for simple use cases
  - Comprehensive error handling and input validation
  - Includes PowerShell and batch scripts for easy execution
  - Full documentation in dedicated README.md

### Fixed
- Fixed URL used to access TinyURL API in `TinyUrlSimpleClient` 

### Changed
- Updated main README.md to document both console app examples
  - Added comparison between full-featured and simple examples
  - Included instructions for running both examples
  - Enhanced console app examples section

### Improved
- Enhanced VS Code development experience
  - Added build and run tasks for `TinyUrlSimpleExample`
  - Added debug configurations for simple console app
  - Support for both integrated and external terminal debugging
- Updated solution file to include both console application projects
- Improved project organization and discoverability

## [1.0.0] - 2025-10-17

### Added
- **Core Library Features**
  - `TinyURLClient` - Comprehensive API client with full feature support
    - Complete TinyURL API integration
    - Analytics and reporting capabilities (raw logs, timeline, general, weekdays, hours)
    - Location analytics with geographic data
    - Top sources and languages analytics
    - Bulk operations support
    - URL management (create, update, delete, archive)
    - Domain and alias management
    - Analytics status and sharing controls
  - `TinyUrlSimpleClient` - Lightweight client for basic URL shortening
    - Simple API for creating shortened URLs
    - Custom alias support
    - Built-in input validation
    - No authentication required for basic operations
  - `TinyUrlOptions` - Configuration class for simple client
  - `TinyUrlException` - Custom exception with detailed error information

- **Authentication Support**
  - Bearer token authentication (recommended for production)
  - API key authentication via URL parameter
  - Support for environment variables and configuration files
  - HttpClient authentication header configuration

- **Examples and Documentation**
  - `TinyUrlConsoleExample` - Full-featured console application
    - Demonstrates both authentication methods
    - Interactive UI for URL shortening
    - Analytics demonstration
    - Comprehensive error handling
    - Input validation
    - PowerShell and batch run scripts
  - Comprehensive README.md with usage examples
  - Detailed API reference documentation
  - Authentication guide with best practices
  - HttpClientFactory usage guidelines

- **Development Tools**
  - VS Code debugging configurations
    - Debug console apps in integrated terminal
    - Debug with external terminal support
    - Run without debugging option
  - VS Code tasks
    - Build tasks for library and console apps
    - Run tasks for quick testing
    - Release build and NuGet pack tasks
    - Clean tasks for maintenance
  - Solution file with organized project structure

- **Testing Infrastructure**
  - Unit tests using xUnit framework
  - Mock-based testing with Moq
  - Assertions with Shouldly
  - Test coverage for core functionality
  - Input validation tests
  - Error handling tests

- **Build and Packaging**
  - .NET 8.0 target framework
  - NuGet package configuration
  - Release build configuration
  - Artifact generation support

### Documentation
- Comprehensive README with:
  - Feature overview and client comparison
  - Installation instructions
  - Authentication guide (Bearer token and API key)
  - Usage examples for both clients
  - HttpClientFactory best practices
  - Dependency injection setup
  - Error handling guidelines
  - API reference
  - Testing guide
  - Development and debugging support
  - Console app examples

- Individual README files for console applications
  - Feature descriptions
  - Running instructions
  - Usage examples
  - Project structure documentation

### Technical Details
- Target Framework: .NET 8.0
- Language: C# with nullable reference types enabled
- HTTP Client: Built on System.Net.Http.HttpClient
- JSON Serialization: Newtonsoft.Json
- API Code Generation: NSwag for TinyURLClient
- Testing: xUnit, Moq, Shouldly

### Project Structure
```
TinyURL-Client/
├── src/
│   ├── HLab.TinyURL.Client/          # Main library
│   └── HLab.TinyURL.Client.Tests/    # Unit tests
├── examples/ConsoleApp/
│   ├── TinyUrlConsoleExample/        # Full-featured example
│   └── TinyUrlSimpleExample/         # Simple client example
├── .vscode/                          # VS Code configuration
├── artifacts/                        # Build outputs
├── CHANGELOG.md                      # This file
└── README.md                         # Main documentation
```

### Notes
- First stable release of HLab.TinyURL.Client
- Supports TinyURL API v1
- Requires .NET 8.0 or later
- Tested on Windows, macOS, and Linux

[Unreleased]: https://github.com/NickolaiA/TinyURL-Client/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/NickolaiA/TinyURL-Client/releases/tag/v1.0.0
