# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

ARDA Analytics is a vanilla JavaScript analytics plugin with an orchestrator architecture pattern. It's a monorepo containing:

- `plugin/` - Core analytics plugin built with TypeScript/Webpack
- `website/` - React demo site with Vite
- `docs/` - Documentation (workspace configured but not currently used)

The plugin uses a service-oriented architecture with micro-services for different analytics functions (UTM tracking, form handling, GTM integration, user journey tracking).

## Common Commands

### Development
```bash
# Install dependencies (uses pnpm workspaces)
pnpm install

# Start all development servers in parallel
pnpm dev

# Plugin development server only (port 8080)
cd plugin && pnpm dev

# Website development server only
cd website && pnpm dev
```

### Building
```bash
# Build all packages
pnpm build

# Build plugin only (creates UMD, CommonJS, and ESM bundles)
cd plugin && pnpm build

# Build website only
cd website && pnpm build
```

### Testing & Quality
```bash
# Run tests in all packages
pnpm test

# Plugin tests with Jest
cd plugin && pnpm test
cd plugin && pnpm test:watch
cd plugin && pnpm test:coverage

# Linting (all packages)
pnpm lint

# Plugin linting with TypeScript ESLint
cd plugin && pnpm lint
cd plugin && pnpm lint:fix
```

## Architecture Overview

### Plugin Architecture
The plugin follows an orchestrator pattern with a main service class (`AnalyticsService`) that coordinates multiple micro-services:

- **UTM Tracking** (`analytics-micro-services/utm-tracking.ts`) - Captures and manages UTM parameters
- **Form Tracking** (`analytics-micro-services/utm-form.ts`) - Automatically adds UTM fields to forms
- **GTM Integration** (`analytics-micro-services/gtm-event-push.ts`) - Pushes events to Google Tag Manager
- **User Journey Tracking** (`analytics-micro-services/user-journey-tracking.ts`) - Tracks user interaction sequences

### Main Entry Points
- `plugin/src/index.ts` - Main plugin class (`ARDAAnalytics`) that wraps the `AnalyticsService`
- `plugin/src/analytics.service.ts` - Central orchestrator service
- `plugin/src/analytics-functions.service.ts` - High-level analytics functions

### Build System
- **Plugin**: Uses Webpack with Babel/TypeScript compilation
- **Website**: Uses Vite with React/TypeScript
- **Distribution**: Plugin builds to multiple formats (UMD for CDN, CommonJS, ESM)

### Development Patterns
- The plugin is designed to work with or without framework dependencies
- Uses TypeScript with comprehensive type definitions
- Includes debug mode functionality controlled by configuration
- Supports both auto-initialization and manual initialization
- MutationObserver for dynamic form detection
- Service pattern with static methods for ease of use

### Testing
- Plugin uses Jest with jsdom environment
- Tests are located in `plugin/src/__tests__/`
- Coverage reports generated in `plugin/coverage/`

### Build Outputs
Plugin builds create:
- `dist/your-plugin.min.js` - Minified UMD for CDN
- `dist/index.js` - CommonJS for Node.js/NPM
- `dist/index.esm.js` - ES modules for modern bundlers
- `dist/index.d.ts` - TypeScript declarations

## Template Usage

This is a template project. To customize for your plugin:

1. **Replace Placeholder Values**: Search and replace template placeholders throughout the project:
   - `{{PLUGIN_NAME}}` - Your plugin's display name
   - `{{PLUGIN_TAGLINE}}` - Your plugin's tagline
   - `{{AUTHOR_NAME}}` - Your name or organization
   - `YourPlugin` - Your actual plugin class name
   - `your-plugin` - Your plugin file names

2. **Implement Your Plugin Logic**: Replace the example functionality in `plugin/src/plugin-modules/` with your specific plugin features

3. **Customize Website Content**: Update JSON files in `website/src/data/` to match your plugin's branding and features

4. **Update Documentation**: Modify README files and add your plugin-specific documentation

## Working with Claude Code

When using Claude Code with this template:

- Help users understand how to customize the template for their specific plugin
- Guide users through the placeholder replacement process
- Suggest appropriate modifications based on the user's plugin requirements
- Maintain the architectural patterns while allowing for customization
- Focus on the template's flexibility and extensibility