# Plugin Development Template

> A comprehensive template for building modern JavaScript plugins with marketing websites

## 🚀 Quick Start

This template provides everything you need to create a professional JavaScript plugin with an accompanying marketing/documentation website.

### 1. **Use This Template**
```bash
# Clone or fork this repository
git clone https://github.com/your-org/plugin-template.git your-plugin-name
cd your-plugin-name

# Install dependencies
pnpm install
```

### 2. **Customize Your Plugin**
Replace placeholder values throughout the project:

- `{{PLUGIN_NAME}}` - Your plugin's display name
- `{{PLUGIN_TAGLINE}}` - Your plugin's tagline/slogan  
- `{{PLUGIN_DESCRIPTION}}` - Brief description of your plugin
- `{{SHORT_NAME}}` - Abbreviated name (3-4 letters)
- `{{AUTHOR_NAME}}` - Your name or organization
- `{{AUTHOR_EMAIL}}` - Contact email
- `{{GITHUB_URL}}` - Your GitHub repository URL
- `{{TWITTER_HANDLE}}` - Your Twitter handle
- `{{BUNDLE_SIZE}}` - Your plugin's bundle size
- `{{VERSION}}` - Current version number

### 3. **Start Development**
```bash
# Start all development servers
pnpm dev

# Or start individually
cd plugin && pnpm dev    # Plugin development (port 8080)
cd website && pnpm dev   # Website development (port 5173)
```

## 📋 What's Included

### Plugin Development Environment
- **Modern Build System**: Webpack + Babel + TypeScript
- **Multiple Output Formats**: UMD, CommonJS, ES modules
- **Development Server**: Hot reload with source maps
- **Testing Setup**: Jest with jsdom environment
- **Linting**: ESLint + TypeScript ESLint
- **Type Definitions**: Comprehensive TypeScript declarations

### Marketing/Documentation Website
- **React + Vite**: Fast development and builds
- **Tailwind CSS**: Utility-first styling with dark mode
- **Shadcn-ui Components**: Professional UI components
- **JSON-Powered Content**: Easy customization without code changes
- **SEO Optimized**: Meta tags, Open Graph, structured data
- **Responsive Design**: Mobile-first approach

### Professional Features
- **Orchestrator Architecture**: Modular, extensible plugin design
- **Configuration Management**: Flexible plugin configuration
- **Event Tracking**: Built-in event system
- **Feature Management**: Dynamic feature toggling
- **Lifecycle Hooks**: Plugin lifecycle management
- **Demo Pages**: Interactive plugin demonstrations
- **Documentation**: API reference and guides

## 🏗️ Architecture

### Plugin Architecture (Orchestrator Pattern)
```
YourPlugin (Main Class)
├── PluginService (Orchestrator)
│   ├── EventTracker (Event tracking)
│   ├── ConfigManager (Configuration)
│   ├── LifecycleManager (Hooks & lifecycle)
│   └── FeatureManager (Feature toggles)
└── PluginFunctions (High-level operations)
```

### Website Architecture
```
website/
├── src/
│   ├── data/           # JSON content files
│   ├── components/     # React components
│   ├── pages/          # Page components
│   ├── hooks/          # Custom React hooks
│   └── lib/            # Utilities
└── dist/               # Built website
```

## 🛠️ Customization Guide

### 1. Plugin Customization

#### Replace Template Code
1. **Main Plugin Class**: Update `YourPlugin` class in `plugin/src/index.ts`
2. **Plugin Services**: Modify services in `plugin/src/plugin-modules/`
3. **Configuration**: Update interfaces in `plugin/src/plugin-modules/config-management.ts`
4. **Features**: Customize default features in `plugin/src/plugin-modules/feature-management.ts`

#### Example: Creating a Modal Plugin
```javascript
// Replace template functionality with modal-specific features
class ModalPlugin extends YourPlugin {
  showModal(content, options = {}) {
    // Your modal logic here
    this.trackEvent('modal_shown', { content: content.substring(0, 50) })
  }
  
  hideModal() {
    // Your hide logic here  
    this.trackEvent('modal_hidden')
  }
}
```

### 2. Website Customization

#### Update Content
1. **Branding**: Edit `website/src/data/branding.json`
2. **Navigation**: Update `website/src/data/header-footer.json`  
3. **SEO**: Modify `website/src/data/metadata-seo.json`

#### Add Custom Pages
1. Create page component in `website/src/pages/`
2. Add route in `website/src/App.jsx`
3. Update navigation in `header-footer.json`

### 3. Build Configuration

#### Plugin Builds
- **Development**: `plugin/webpack.config.js` (dev server)
- **Production**: Multiple outputs (UMD, CommonJS, ESM)
- **File Names**: Update `your-plugin.min.js` references

#### Website Builds  
- **Vite Config**: `website/vite.config.js`
- **Tailwind**: `website/tailwind.config.js`
- **TypeScript**: `website/tsconfig.json`

## 📦 Distribution

### Plugin Distribution
```bash
cd plugin

# Build all formats
pnpm build

# Test before publishing
pnpm test
pnpm lint

# Publish to NPM
npm publish
```

### Website Deployment
```bash
cd website

# Build for production
pnpm build

# Deploy to Netlify, Vercel, GitHub Pages, etc.
# Built files are in dist/ directory
```

## 🎯 Features to Implement

The template provides a foundation - here are common plugin features to add:

### Core Plugin Features
- [ ] Your specific plugin functionality
- [ ] Data validation and sanitization
- [ ] Error handling and recovery
- [ ] Performance optimization
- [ ] Browser compatibility testing

### Advanced Features
- [ ] Plugin extensions/addons system
- [ ] Theming and customization
- [ ] Internationalization (i18n)
- [ ] Analytics and telemetry
- [ ] A/B testing framework

### Website Enhancements
- [ ] Blog/changelog section
- [ ] User authentication
- [ ] Plugin playground/sandbox
- [ ] Community features
- [ ] Payment/pricing pages

## 🧪 Testing

### Plugin Testing
```bash
cd plugin

# Run tests
pnpm test

# Watch mode
pnpm test:watch

# Coverage report
pnpm test:coverage
```

### Website Testing
```bash
cd website

# Lint code
pnpm lint

# Type checking
tsc --noEmit

# Build test
pnpm build
```

## 📚 Documentation Examples

### Plugin Usage Documentation
```javascript
// Basic usage
const plugin = new YourPlugin({
  debug: true,
  enableEventTracking: true,
  custom: {
    apiKey: 'your-api-key'
  }
})

// Track events
plugin.trackEvent('user_action', { 
  button: 'signup',
  location: 'header' 
})

// Feature management
plugin.toggleFeature('notifications', true)
plugin.isFeatureEnabled('analytics') // true/false

// Configuration
plugin.updateConfig({
  api: { timeout: 10000 },
  ui: { theme: 'dark' }
})
```

### Website Integration
```javascript
// React hook usage
import { usePlugin } from '@/hooks/usePlugin'

function MyComponent() {
  const { plugin, isLoaded } = usePlugin({
    debug: true,
    enableEventTracking: true
  })
  
  if (!isLoaded) return <div>Loading...</div>
  
  return (
    <button onClick={() => plugin.trackEvent('button_click')}>
      Click Me
    </button>
  )
}
```

## 🔧 Development Commands

### Root Commands (Monorepo)
```bash
pnpm install      # Install all dependencies
pnpm dev          # Start all dev servers
pnpm build        # Build all packages
pnpm test         # Test all packages
pnpm lint         # Lint all packages
```

### Plugin Commands
```bash
cd plugin
pnpm dev          # Development server (port 8080)
pnpm build        # Build all formats
pnpm test         # Run tests
pnpm lint         # Lint TypeScript/JavaScript
```

### Website Commands  
```bash
cd website
pnpm dev          # Development server (port 5173)
pnpm build        # Build for production
pnpm preview      # Preview production build
pnpm lint         # Lint React/TypeScript
```

## 🤝 Contributing

This template is designed to be forked and customized. To contribute improvements:

1. Fork the template repository
2. Create a feature branch
3. Test your changes thoroughly
4. Submit a pull request with clear description

## 📄 License

MIT License - feel free to use this template for any project, commercial or personal.

## 🙋 Support

- **Template Issues**: Report bugs or request features in the template repository
- **Plugin Development**: Check the plugin documentation in `plugin/README.md`
- **Website Development**: See website documentation in `website/README.md`

---

**Ready to build something amazing?** Start by customizing the placeholder values and building your first plugin feature!