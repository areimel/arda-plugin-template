/**
 * Plugin Template - Main Plugin Entry Point
 * 
 * This is a template for building website plugins with an orchestrator architecture.
 * Replace the example functionality with your specific plugin logic while maintaining
 * the architectural patterns.
 * 
 * The plugin follows these patterns:
 * - Orchestrator pattern for service coordination
 * - Modular micro-services for different features
 * - Configuration-driven behavior
 * - Lifecycle management and hooks
 * - Event tracking and feature management
 */

import { PluginService } from './plugin.service';
import type { 
	PluginConfig,
	ConfigResult,
	EventData,
	CustomEvent,
	LifecycleEvent,
	HookCallback,
	FeatureConfig,
	FeatureEvent
} from './plugin.service';

// Import debug mode functionality
let debugMode = false;
function debugLog(...args: unknown[]): void {
	if (debugMode) {
		console.log('[Your Plugin]', ...args);
	}
}

// Plugin initialization options interface
interface PluginInitOptions {
	debug?: boolean;
	autoInit?: boolean;
	enableEventTracking?: boolean;
	enableDataPersistence?: boolean;
	enableNotifications?: boolean;
	custom?: Record<string, any>;
}

/**
 * Your Plugin Class
 * 
 * This is the main plugin class that users will interact with.
 * Customize this class name and functionality for your specific plugin.
 * 
 * Example usage:
 * ```javascript
 * const plugin = new YourPlugin({
 *   debug: true,
 *   enableEventTracking: true,
 *   custom: { apiKey: 'your-key' }
 * });
 * 
 * plugin.trackEvent('user_action', { button: 'signup' });
 * ```
 */
class YourPlugin {
	private isInitialized: boolean = false;
	private readonly version: string = '0.2.0';
	private readonly startTime: number = Date.now();
	private initOptions: PluginInitOptions;

	constructor(options: PluginInitOptions = {}) {
		// Default configuration
		this.initOptions = {
			debug: false,
			autoInit: true,
			enableEventTracking: true,
			enableDataPersistence: true,
			enableNotifications: false,
			custom: {},
			...options,
		};

		// Initialize debug mode
		debugMode = this.initOptions.debug || false;

		// Auto-initialize if configured
		if (this.initOptions.autoInit) {
			this.init();
		}
	}

	/**
	 * Initialize the plugin and all services
	 */
	public init(): void {
		try {
			debugLog(`Initializing Your Plugin v${this.version}`);

			// Create plugin configuration from init options
			const pluginConfig: Partial<PluginConfig> = {
				debug: this.initOptions.debug,
				enabled: true,
				features: {
					autoTracking: this.initOptions.enableEventTracking || false,
					persistence: this.initOptions.enableDataPersistence || false,
					notifications: this.initOptions.enableNotifications || false
				},
				custom: this.initOptions.custom || {}
			};

			// Initialize the core plugin service
			PluginService.initialize(pluginConfig);

			// Register lifecycle hooks for this plugin instance
			this.setupLifecycleHooks();

			// Mark as initialized
			this.isInitialized = true;

			debugLog(`Your Plugin v${this.version} initialized successfully`);
		} catch (error) {
			console.error('Your Plugin initialization failed:', error);
		}
	}

	/**
	 * Track a custom event
	 * @param eventName - The event name to track
	 * @param data - Optional event data
	 * @returns boolean indicating success
	 */
	public trackEvent(eventName: string, data?: Record<string, any>): boolean {
		if (!this.isInitialized) {
			console.warn('Your Plugin not initialized. Call init() first.');
			return false;
		}
		
		return PluginService.trackEvent(eventName, data);
	}

	/**
	 * Enable or disable a feature
	 * @param featureName - The feature name to toggle
	 * @param enabled - Whether to enable or disable
	 * @returns boolean indicating success
	 */
	public toggleFeature(featureName: string, enabled?: boolean): boolean {
		if (!this.isInitialized) {
			console.warn('Your Plugin not initialized. Call init() first.');
			return false;
		}
		
		return PluginService.toggleFeature(featureName, enabled);
	}

	/**
	 * Check if a feature is enabled
	 * @param featureName - The feature name to check
	 * @returns boolean indicating if feature is enabled
	 */
	public isFeatureEnabled(featureName: string): boolean {
		return PluginService.isFeatureEnabled(featureName);
	}

	/**
	 * Get current plugin configuration
	 * @returns Plugin configuration object
	 */
	public getConfig(): PluginConfig {
		return PluginService.getConfig();
	}

	/**
	 * Get plugin summary with statistics
	 * @returns Plugin summary object
	 */
	public getPluginSummary() {
		return PluginService.getPluginSummary();
	}

	/**
	 * Get recent events
	 * @param limit - Maximum number of events to return
	 * @returns Array of recent events
	 */
	public getRecentEvents(limit: number = 50): CustomEvent[] {
		return PluginService.getRecentEvents(limit);
	}

	/**
	 * Check if a specific event has occurred
	 * @param eventName - Name of the event to check
	 * @returns Whether the event occurred
	 */
	public hasEventOccurred(eventName: string): boolean {
		return PluginService.hasEventOccurred(eventName);
	}

	/**
	 * Register a lifecycle hook
	 * @param event - The lifecycle event to hook into
	 * @param callback - Function to execute when event occurs
	 * @returns Hook ID for later removal
	 */
	public onLifecycleEvent(event: LifecycleEvent, callback: HookCallback): string {
		return PluginService.onLifecycleEvent(event, callback);
	}

	/**
	 * Update plugin configuration
	 * @param newConfig - Partial configuration to merge
	 * @returns Configuration update result
	 */
	public updateConfig(newConfig: Partial<PluginConfig>): ConfigResult {
		return PluginService.updateConfig(newConfig);
	}

	/**
	 * Get plugin version
	 * @returns Version string
	 */
	public getVersion(): string {
		return this.version;
	}

	/**
	 * Check if plugin is initialized
	 * @returns Initialization status
	 */
	public isReady(): boolean {
		return this.isInitialized;
	}

	/**
	 * Get initialization options
	 * @returns Current initialization options
	 */
	public getInitOptions(): PluginInitOptions {
		return { ...this.initOptions };
	}

	/**
	 * Update initialization options (requires re-initialization)
	 * @param newOptions - New initialization options
	 */
	public updateInitOptions(newOptions: Partial<PluginInitOptions>): void {
		this.initOptions = { ...this.initOptions, ...newOptions };
		
		// Update debug mode
		debugMode = this.initOptions.debug || false;
		
		debugLog('Initialization options updated', this.initOptions);
	}

	/**
	 * Clear all plugin data
	 */
	public clearData(): void {
		PluginService.clearData();
		debugLog('All plugin data cleared');
	}

	/**
	 * Debug current state
	 */
	public debug(): void {
		console.group('🔍 Your Plugin Debug Information');
		console.log('Version:', this.version);
		console.log('Initialized:', this.isInitialized);
		console.log('Running for:', Date.now() - this.startTime, 'ms');
		console.log('Init Options:', this.initOptions);
		console.log('Plugin Config:', this.getConfig());
		console.log('Plugin Summary:', this.getPluginSummary());
		console.log('Recent Events:', this.getRecentEvents(10));
		PluginService.debug();
		console.groupEnd();
	}

	/**
	 * Destroy the plugin instance
	 */
	public destroy(): void {
		PluginService.destroy();
		this.isInitialized = false;
		debugLog('Your Plugin destroyed');
	}

	/**
	 * Setup lifecycle hooks for this plugin instance
	 */
	private setupLifecycleHooks(): void {
		// Example lifecycle hooks - customize for your plugin
		PluginService.onLifecycleEvent('ready', () => {
			debugLog('Plugin is ready');
		});

		PluginService.onLifecycleEvent('error', (error) => {
			console.error('Plugin error:', error);
		});

		PluginService.onLifecycleEvent('destroy', () => {
			debugLog('Plugin is being destroyed');
		});
	}
}

// Export for different module systems
export default YourPlugin;
export { PluginService };

// Export types for TypeScript users
export type { 
	PluginInitOptions,
	PluginConfig,
	ConfigResult,
	EventData,
	CustomEvent,
	LifecycleEvent,
	HookCallback,
	FeatureConfig,
	FeatureEvent
};

// For UMD builds and global usage
declare global {
	interface Window {
		YourPlugin?: typeof YourPlugin;
	}
}

if (typeof window !== 'undefined') {
	window.YourPlugin = YourPlugin;
	
	// Also expose the plugin service for advanced usage
	(window as any).YourPlugin.PluginService = PluginService;
}

// For CommonJS
if (typeof module !== 'undefined' && module.exports) {
	module.exports = YourPlugin;
}