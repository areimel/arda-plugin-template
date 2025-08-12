/**
 * Your Plugin TypeScript Declarations
 * 
 * Comprehensive type definitions for the plugin template.
 * Customize these types to match your specific plugin needs.
 */

declare namespace YourPlugin {
	// ========================================
	// CORE PLUGIN CONFIGURATION
	// ========================================
	interface PluginInitOptions {
		debug?: boolean;
		autoInit?: boolean;
		enableEventTracking?: boolean;
		enableDataPersistence?: boolean;
		enableNotifications?: boolean;
		custom?: Record<string, any>;
	}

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

	interface ConfigResult {
		success: boolean;
		error?: string;
		config?: PluginConfig;
	}

	// ========================================
	// EVENT TRACKING TYPES
	// ========================================
	interface CustomEvent {
		id: string;
		name: string;
		data?: Record<string, any>;
		timestamp: string;
		sessionId: string;
	}

	interface EventData {
		totalEvents: number;
		uniqueEvents: number;
		sessionEvents: number;
		lastEventTime?: string;
		topEvents: Array<{ name: string; count: number; }>;
	}

	// ========================================
	// LIFECYCLE MANAGEMENT TYPES
	// ========================================
	type LifecycleEvent = 
		| 'init'
		| 'ready'
		| 'start'
		| 'stop'
		| 'pause'
		| 'resume'
		| 'destroy'
		| 'error'
		| 'config_change'
		| 'feature_toggle'
		| 'data_load'
		| 'data_save'
		| 'api_connect'
		| 'api_disconnect';

	type HookCallback = (data?: any) => void | Promise<void>;

	// ========================================
	// FEATURE MANAGEMENT TYPES
	// ========================================
	interface FeatureConfig {
		name: string;
		enabled: boolean;
		description?: string;
		version?: string;
		dependencies?: string[];
		metadata?: Record<string, any>;
	}

	interface FeatureEvent {
		featureName: string;
		enabled: boolean;
		timestamp: string;
		previousState?: boolean;
	}

	// ========================================
	// PLUGIN FUNCTIONS TYPES
	// ========================================
	interface PluginOperationResult {
		success: boolean;
		data?: any;
		error?: string;
		timestamp: string;
	}

	interface BatchConfig {
		batchSize?: number;
		delayMs?: number;
		onProgress?: (processed: number, total: number) => void;
		onComplete?: (results: PluginOperationResult[]) => void;
	}

	// ========================================
	// PLUGIN SERVICE INTERFACE
	// ========================================
	interface PluginService {
		// Initialization
		initialize(config?: Partial<PluginConfig>): void;

		// Configuration Methods
		getConfig(): PluginConfig;
		updateConfig(newConfig: Partial<PluginConfig>): ConfigResult;
		getConfigValue<T>(key: string): T | undefined;

		// Event Tracking Methods
		trackEvent(eventName: string, data?: Record<string, any>): boolean;
		getRecentEvents(limit?: number): CustomEvent[];
		hasEventOccurred(eventName: string): boolean;
		getEventStats(): EventData;

		// Lifecycle Methods
		onLifecycleEvent(event: LifecycleEvent, callback: HookCallback): string;
		triggerLifecycleEvent(event: LifecycleEvent, data?: any): void;
		removeLifecycleHook(hookId: string): boolean;

		// Feature Management Methods
		isFeatureEnabled(featureName: string): boolean;
		toggleFeature(featureName: string, enabled?: boolean): boolean;
		getActiveFeatures(): FeatureConfig[];
		onFeatureChange(featureName: string, callback: (enabled: boolean) => void): string;

		// Utility Methods
		getPluginSummary(): {
			config: PluginConfig;
			eventStats: EventData;
			activeFeatures: FeatureConfig[];
			timestamp: string;
		};
		clearData(): void;
		debug(): void;
		destroy(): void;
	}

	// ========================================
	// LEGACY SUPPORT TYPES (if needed)
	// ========================================
	interface LegacyEventData {
		type: string;
		element?: HTMLElement;
		url?: string;
		timestamp: number;
		metadata?: Record<string, unknown>;
	}

	type LegacyEventHandler = (eventData: LegacyEventData) => void;
}

// ========================================
// MAIN PLUGIN CLASS DECLARATION
// ========================================
declare class YourPlugin {
	/**
	 * Create a new plugin instance
	 * @param options Initialization options
	 */
	constructor(options?: YourPlugin.PluginInitOptions);

	/**
	 * Initialize the plugin and all services
	 */
	init(): void;

	/**
	 * Track a custom event
	 * @param eventName The event name to track
	 * @param data Optional event data
	 * @returns boolean indicating success
	 */
	trackEvent(eventName: string, data?: Record<string, any>): boolean;

	/**
	 * Enable or disable a feature
	 * @param featureName The feature name to toggle
	 * @param enabled Whether to enable or disable
	 * @returns boolean indicating success
	 */
	toggleFeature(featureName: string, enabled?: boolean): boolean;

	/**
	 * Check if a feature is enabled
	 * @param featureName The feature name to check
	 * @returns boolean indicating if feature is enabled
	 */
	isFeatureEnabled(featureName: string): boolean;

	/**
	 * Get current plugin configuration
	 * @returns Plugin configuration object
	 */
	getConfig(): YourPlugin.PluginConfig;

	/**
	 * Update plugin configuration
	 * @param newConfig Partial configuration to merge
	 * @returns Configuration update result
	 */
	updateConfig(newConfig: Partial<YourPlugin.PluginConfig>): YourPlugin.ConfigResult;

	/**
	 * Get plugin summary with statistics
	 * @returns Plugin summary object
	 */
	getPluginSummary(): {
		config: YourPlugin.PluginConfig;
		eventStats: YourPlugin.EventData;
		activeFeatures: YourPlugin.FeatureConfig[];
		timestamp: string;
	};

	/**
	 * Get recent events
	 * @param limit Maximum number of events to return
	 * @returns Array of recent events
	 */
	getRecentEvents(limit?: number): YourPlugin.CustomEvent[];

	/**
	 * Check if a specific event has occurred
	 * @param eventName Name of the event to check
	 * @returns Whether the event occurred
	 */
	hasEventOccurred(eventName: string): boolean;

	/**
	 * Register a lifecycle hook
	 * @param event The lifecycle event to hook into
	 * @param callback Function to execute when event occurs
	 * @returns Hook ID for later removal
	 */
	onLifecycleEvent(event: YourPlugin.LifecycleEvent, callback: YourPlugin.HookCallback): string;

	/**
	 * Get initialization options
	 * @returns Current initialization options
	 */
	getInitOptions(): YourPlugin.PluginInitOptions;

	/**
	 * Update initialization options (requires re-initialization)
	 * @param newOptions New initialization options
	 */
	updateInitOptions(newOptions: Partial<YourPlugin.PluginInitOptions>): void;

	/**
	 * Clear all plugin data
	 */
	clearData(): void;

	/**
	 * Get plugin version
	 * @returns Version string
	 */
	getVersion(): string;

	/**
	 * Check if plugin is initialized
	 * @returns Initialization status
	 */
	isReady(): boolean;

	/**
	 * Debug current state
	 */
	debug(): void;

	/**
	 * Destroy the plugin instance
	 */
	destroy(): void;
}

// ========================================
// MODULE EXPORTS
// ========================================
export default YourPlugin;
export { YourPlugin };

// Export individual service types
export type { 
	YourPlugin as YourPluginNamespace,
	YourPlugin.PluginInitOptions,
	YourPlugin.PluginConfig,
	YourPlugin.ConfigResult,
	YourPlugin.CustomEvent,
	YourPlugin.EventData,
	YourPlugin.LifecycleEvent,
	YourPlugin.HookCallback,
	YourPlugin.FeatureConfig,
	YourPlugin.FeatureEvent,
	YourPlugin.PluginOperationResult,
	YourPlugin.BatchConfig,
	YourPlugin.PluginService
};

// ========================================
// GLOBAL DECLARATIONS
// ========================================
declare global {
	interface Window {
		YourPlugin?: typeof YourPlugin;
		// Add any global declarations your plugin needs
	}
}