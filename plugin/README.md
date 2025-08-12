# Your Plugin Name

> A lightweight, modular JavaScript plugin built with the orchestrator architecture pattern

## Overview

This is a template for building modern JavaScript plugins with a modular, extensible architecture. It provides a solid foundation for creating any type of website plugin while maintaining clean code organization and professional development practices.

## Features

- <× **Orchestrator Architecture** - Modular service-oriented design
- =æ **Multiple Distribution Formats** - UMD, CommonJS, and ES modules
- =' **Configuration Management** - Flexible plugin configuration system
- =Ê **Event Tracking** - Built-in event tracking and analytics
- <¯ **Feature Management** - Dynamic feature toggling and management
- = **Lifecycle Hooks** - Plugin lifecycle management and hooks
- =á **TypeScript Support** - Full TypeScript declarations included
- =€ **Zero Dependencies** - Pure vanilla JavaScript
- =ñ **Cross-Platform** - Works in all modern browsers

## Installation

### Via NPM
```bash
npm install @your-org/your-plugin-name
# or
pnpm add @your-org/your-plugin-name
# or
yarn add @your-org/your-plugin-name
```

### Via CDN
```html
<script src="https://cdn.jsdelivr.net/npm/@your-org/your-plugin-name@latest/dist/your-plugin.min.js"></script>
```

## Quick Start

### Basic Usage

```javascript
// Initialize the plugin
const plugin = new YourPlugin({
  debug: true,
  enableEventTracking: true,
  enableDataPersistence: true,
  custom: {
    // Your custom configuration
    apiKey: 'your-api-key',
    theme: 'dark'
  }
});

// Track custom events
plugin.trackEvent('user_action', {
  action: 'button_click',
  element: 'signup_button'
});

// Enable/disable features
plugin.toggleFeature('notifications', true);

// Get plugin statistics
const summary = plugin.getPluginSummary();
console.log('Plugin Stats:', summary);
```

### Advanced Usage

```javascript
// Manual initialization
const plugin = new YourPlugin({ autoInit: false });

// Register lifecycle hooks
plugin.onLifecycleEvent('ready', () => {
  console.log('Plugin is ready!');
});

// Initialize when ready
plugin.init();

// Feature change listeners
plugin.onFeatureChange('notifications', (enabled) => {
  console.log('Notifications', enabled ? 'enabled' : 'disabled');
});

// Configuration updates
plugin.updateConfig({
  features: {
    notifications: true,
    autoTracking: false
  }
});
```

## Configuration

### Plugin Options

```typescript
interface PluginInitOptions {
  debug?: boolean;                    // Enable debug logging
  autoInit?: boolean;                 // Auto-initialize on creation
  enableEventTracking?: boolean;      // Enable event tracking
  enableDataPersistence?: boolean;    // Enable data persistence
  enableNotifications?: boolean;      // Enable notifications
  custom?: Record<string, any>;       // Custom configuration
}
```

### Runtime Configuration

```typescript
interface PluginConfig {
  debug: boolean;
  version: string;
  enabled: boolean;
  features: {
    autoTracking: boolean;
    persistence: boolean;
    notifications: boolean;
  };
  api: {
    endpoint?: string;
    apiKey?: string;
    timeout: number;
  };
  ui: {
    theme: 'light' | 'dark' | 'auto';
    language: string;
    showNotifications: boolean;
  };
  performance: {
    maxEvents: number;
    storageLimit: number;
    batchSize: number;
  };
  custom: Record<string, any>;
}
```

## API Reference

### Core Methods

#### `init(): void`
Initialize the plugin and all services.

#### `destroy(): void`
Destroy the plugin instance and clean up resources.

#### `getVersion(): string`
Get the plugin version.

#### `isReady(): boolean`
Check if the plugin is initialized and ready.

### Event Tracking

#### `trackEvent(eventName: string, data?: Record<string, any>): boolean`
Track a custom event with optional data.

#### `getRecentEvents(limit?: number): CustomEvent[]`
Get recent events from the current session.

#### `hasEventOccurred(eventName: string): boolean`
Check if a specific event has occurred.

### Feature Management

#### `toggleFeature(featureName: string, enabled?: boolean): boolean`
Enable or disable a feature.

#### `isFeatureEnabled(featureName: string): boolean`
Check if a feature is enabled.

### Configuration

#### `getConfig(): PluginConfig`
Get current plugin configuration.

#### `updateConfig(newConfig: Partial<PluginConfig>): ConfigResult`
Update plugin configuration.

#### `getInitOptions(): PluginInitOptions`
Get initialization options.

### Lifecycle

#### `onLifecycleEvent(event: LifecycleEvent, callback: HookCallback): string`
Register a lifecycle hook.

## Development

### Plugin Architecture

The plugin follows an orchestrator pattern with these core services:

- **PluginService** - Main orchestrator service
- **EventTracker** - Event tracking and analytics
- **ConfigManager** - Configuration management
- **LifecycleManager** - Plugin lifecycle and hooks
- **FeatureManager** - Feature toggling and management

### Extending the Plugin

To add new functionality:

1. Create a new service in `src/plugin-modules/`
2. Import and integrate it in `src/plugin.service.ts`
3. Expose public methods in `src/index.ts`
4. Update TypeScript definitions in `src/index.d.ts`

### Build Commands

```bash
# Development server
npm run dev

# Build all formats
npm run build

# Run tests
npm run test

# Type checking
npm run build:types

# Linting
npm run lint
```

## Browser Support

- Chrome/Edge: 60+
- Firefox: 55+
- Safari: 12+
- iOS Safari: 12+
- Android Chrome: 60+

## License

MIT License - see [LICENSE](../LICENSE) file for details.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Customization Guide

This is a template - here's how to customize it for your specific plugin:

### 1. Replace Placeholder Names
- Search and replace `YourPlugin` with your actual plugin class name
- Update `@your-org/your-plugin-name` in package.json
- Update `your-plugin.min.js` references in build files

### 2. Customize Features
- Modify the default features in `src/plugin-modules/feature-management.ts`
- Add your specific plugin modules in `src/plugin-modules/`
- Update configuration interfaces in `src/plugin-modules/config-management.ts`

### 3. Update Documentation
- Replace this README with your plugin-specific documentation
- Update code examples to reflect your plugin's functionality
- Add API documentation for your specific features

### 4. Add Your Logic
- Replace example functions in `src/plugin-functions.service.ts`
- Implement your specific plugin functionality
- Add integration with external services if needed

## Template Features

This template provides:

-  Modern build system (Webpack + Babel + TypeScript)
-  Multiple output formats (UMD, CommonJS, ES modules)
-  Comprehensive TypeScript definitions
-  Event tracking and analytics framework
-  Configuration management system
-  Feature toggle system
-  Lifecycle management and hooks
-  Development server and hot reload
-  Testing setup with Jest
-  Linting with ESLint
-  Professional project structure