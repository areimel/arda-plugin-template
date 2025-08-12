# Template Usage Guide

## 🚀 Quick Setup

This template is now ready to use out-of-the-box for development and testing. Follow these steps to customize it for your plugin:

### 1. **Development-Ready State**

The template includes working default values so you can:
```bash
# Start development immediately
pnpm install
pnpm dev

# Website will be at http://localhost:5173
# Plugin dev server at http://localhost:8080
```

### 2. **Customize for Your Plugin**

Replace these placeholder values throughout the project:

#### **Branding Placeholders** (Already have dev-friendly defaults)
- `Your Plugin` → Your actual plugin name
- `Plugin Made Simple` → Your plugin tagline
- `YPN` → Your plugin abbreviation (3-4 letters)
- `Your Plugin Description` → Brief description of your plugin

#### **Contact Information**
- `Your Name` → Your name or organization
- `@your_handle` → Your Twitter handle
- `https://github.com/your-org/your-plugin` → Your GitHub URL
- `https://discord.gg/your-discord` → Your Discord invite
- `Your Company` → Your company name

#### **URLs and Links**
- `https://your-plugin-website.com` → Your website URL
- `https://status.your-plugin.com` → Your status page URL

### 3. **File-by-File Replacement Guide**

#### **JSON Configuration Files** (Most Important)
```bash
website/src/data/branding.json       # Plugin name, features, highlights
website/src/data/metadata-seo.json   # SEO metadata, page titles
website/src/data/header-footer.json  # Navigation, social links
```

#### **Package Configuration**
```bash
package.json                 # Root project info
plugin/package.json         # Plugin package info  
website/package.json        # Website package info (usually no changes needed)
```

#### **Plugin Code**
```bash
plugin/src/index.ts                    # Main plugin class name
plugin/webpack.config.js               # Build output filename
plugin/src/plugin-modules/             # Customize plugin functionality
```

### 4. **Search and Replace Strategy**

Use your editor's find-and-replace feature:

1. **Plugin Class Name**: `YourPlugin` → `YourActualPluginName`
2. **File Names**: `your-plugin` → `your-actual-plugin-name`
3. **Package Names**: `@your-org/your-plugin-name` → `@your-org/actual-name`

### 5. **Plugin Development**

Replace the template functionality in these files:

```bash
plugin/src/plugin-modules/
├── event-tracking.ts      # Replace with your event logic
├── config-management.ts   # Customize configuration interface
├── lifecycle-management.ts # Add your lifecycle events
└── feature-management.ts  # Define your plugin features
```

### 6. **Website Customization**

#### **Add New Pages**
1. Create component in `website/src/pages/`
2. Add route in `website/src/App.jsx`
3. Update navigation in `header-footer.json`

#### **Customize Demo**
- Update `website/src/pages/demo.jsx` with your plugin demos
- Modify `website/src/components/demo/` components
- Replace `usePlugin` hook with your plugin integration

#### **Update Documentation**
- Modify `website/src/pages/docs/` pages
- Update API documentation
- Add your plugin-specific guides

### 7. **Build and Deploy**

```bash
# Build plugin
cd plugin && pnpm build

# Build website  
cd website && pnpm build

# Deploy website dist/ folder to your hosting platform
```

### 8. **Publish Plugin**

```bash
cd plugin

# Update version
npm version patch

# Build and test
pnpm build
pnpm test
pnpm lint

# Publish to NPM
npm publish
```

## 📝 Template Features Included

### **Plugin Architecture**
- ✅ Orchestrator pattern with micro-services
- ✅ Event tracking system
- ✅ Configuration management  
- ✅ Feature toggles
- ✅ Lifecycle hooks
- ✅ TypeScript definitions
- ✅ Multiple build formats (UMD, CommonJS, ESM)

### **Website Features** 
- ✅ Modern React + Vite setup
- ✅ Tailwind CSS with dark mode
- ✅ JSON-powered content management
- ✅ SEO optimization
- ✅ Responsive design
- ✅ Demo pages
- ✅ Documentation structure

### **Development Tools**
- ✅ Hot reload dev servers
- ✅ TypeScript support
- ✅ ESLint + Prettier
- ✅ Jest testing setup
- ✅ Build optimization
- ✅ Source maps

## 🎯 Next Steps

1. **Try the Template**: Run `pnpm dev` to see it in action
2. **Plan Your Plugin**: Decide what your plugin will do
3. **Customize Gradually**: Start with branding, then functionality
4. **Test Frequently**: Use `pnpm build` to ensure everything works
5. **Deploy Early**: Get your website online to test the full flow

## 🆘 Common Issues

### **Build Errors**
- Check TypeScript errors: `cd plugin && pnpm lint`
- Verify JSON syntax in data files
- Ensure all imports are valid

### **Website Issues**
- Unused variables in React components (safe to ignore warnings)
- Missing dependencies in useEffect (add to dependency array)
- Icon imports (ensure icon names exist in Lucide)

### **Plugin Issues**  
- Missing exports in service modules
- TypeScript declaration mismatches
- Webpack configuration errors

---

**Ready to build your plugin?** Start by running the development servers and exploring the template structure!