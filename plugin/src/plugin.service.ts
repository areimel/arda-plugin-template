import { EventTracker, type EventData, type CustomEvent } from './plugin-modules/event-tracking';
import { ConfigManager, type PluginConfig, type ConfigResult } from './plugin-modules/config-management';
import { LifecycleManager, type LifecycleEvent, type HookCallback } from './plugin-modules/lifecycle-management';
import { 
	FeatureManager,
	getActiveFeatures,
	hasFeatureEnabled,
	toggleFeature,
	debugFeatureState,
	type FeatureConfig,
	type FeatureEvent
} from './plugin-modules/feature-management';

// Development mode flag - set to true for debugging
const devMode = true;

/**
 * Plugin Service - Centralized plugin functionality
 * This service orchestrates various plugin micro-services using the orchestrator pattern
 * 
 * This is a template for building any type of website plugin. Replace the example
 * functionality with your specific plugin logic while maintaining the architectural patterns.
 */
class PluginService {
	
	/**
	 * Initialize the plugin system
	 * Call this when the application starts or when you want to begin plugin operation
	 */
	public static initialize(config?: Partial<PluginConfig>): void {
		if (devMode) {
			console.log('🚀 Plugin Service initialized');
		}
		
		// Initialize configuration management
		this.initializeConfig(config);
		
		// Setup event tracking
		this.setupEventTracking();
		
		// Initialize lifecycle management
		this.initializeLifecycle();
		
		// Initialize feature management
		this.initializeFeatures();
		
		if (devMode) {
			console.log('✅ Plugin Service initialization complete');
		}
	}
	
	/**
	 * Initialize configuration management
	 * This handles plugin configuration and settings
	 */
	private static initializeConfig(config?: Partial<PluginConfig>): void {
		ConfigManager.initialize(config);
		
		if (devMode) {
			console.log('⚙️ Configuration initialized:', ConfigManager.getConfig());
		}
	}
	
	/**
	 * Initialize lifecycle management system
	 * This manages plugin lifecycle events and hooks
	 */
	private static initializeLifecycle(): void {
		// Dynamic import to avoid circular dependencies
		LifecycleManager.initialize();
		
		if (devMode) {
			console.log('🔄 Lifecycle management initialized');
		}
	}
	
	/**
	 * Initialize feature management
	 * This manages plugin features and their states
	 */
	private static initializeFeatures(): void {
		FeatureManager.initialize();
		
		if (devMode) {
			console.log('🎯 Feature management initialized');
		}
	}
	
	/**
	 * Setup event tracking system
	 * Configure automatic event detection and logging
	 */
	private static setupEventTracking(): void {
		EventTracker.initialize();
		
		if (devMode) {
			console.log('📊 Event tracking initialized');
		}
	}
	
	/* ===== CONFIGURATION METHODS ===== */
	
	/**
	 * Get current plugin configuration
	 * @returns Current PluginConfig object
	 */
	public static getConfig(): PluginConfig {
		const config = ConfigManager.getConfig();
		
		if (devMode) {
			console.log('📋 Retrieved plugin configuration:', config);
		}
		
		return config;
	}
	
	/**
	 * Update plugin configuration
	 * @param newConfig - Partial configuration to merge with existing config
	 * @returns ConfigResult indicating success/failure
	 */
	public static updateConfig(newConfig: Partial<PluginConfig>): ConfigResult {
		const result = ConfigManager.updateConfig(newConfig);
		
		if (devMode) {
			console.log('🔄 Configuration updated:', result.success ? 'Success' : 'Failed', result);
		}
		
		return result;
	}
	
	/**
	 * Get a specific configuration value
	 * @param key - The configuration key to retrieve
	 * @returns The configuration value or undefined
	 */
	public static getConfigValue<T>(key: string): T | undefined {
		const value = ConfigManager.getValue<T>(key);
		
		if (devMode) {
			console.log(`📝 Retrieved config value '${key}':`, value);
		}
		
		return value;
	}
	
	/* ===== EVENT TRACKING METHODS ===== */
	
	/**
	 * Track a custom event
	 * @param eventName - Name of the event to track
	 * @param data - Optional event data
	 * @returns boolean indicating if event was tracked successfully
	 */
	public static trackEvent(eventName: string, data?: Record<string, any>): boolean {
		const success = EventTracker.track(eventName, data);
		
		if (devMode) {
			console.log('📊 Event tracked:', success ? 'Success' : 'Failed', { eventName, data });
		}
		
		return success;
	}
	
	/**
	 * Get recent events from the current session
	 * @param limit - Maximum number of events to return (default: 50)
	 * @returns Array of recent CustomEvent objects
	 */
	public static getRecentEvents(limit: number = 50): CustomEvent[] {
		const events = EventTracker.getRecentEvents(limit);
		
		if (devMode) {
			console.log(`📋 Retrieved ${events.length} recent events`);
		}
		
		return events;
	}
	
	/**
	 * Check if a specific event has occurred in the current session
	 * @param eventName - Name of the event to check for
	 * @returns boolean indicating if the event occurred
	 */
	public static hasEventOccurred(eventName: string): boolean {
		const occurred = EventTracker.hasEventOccurred(eventName);
		
		if (devMode) {
			console.log(`🔍 Event '${eventName}' occurred:`, occurred);
		}
		
		return occurred;
	}
	
	/**
	 * Get event statistics
	 * @returns EventData with counts and summary information
	 */
	public static getEventStats(): EventData {
		const stats = EventTracker.getStats();
		
		if (devMode) {
			console.log('📊 Event statistics:', stats);
		}
		
		return stats;
	}
	
	/* ===== LIFECYCLE METHODS ===== */
	
	/**
	 * Register a lifecycle hook
	 * @param event - The lifecycle event to hook into
	 * @param callback - Function to execute when the event occurs
	 * @returns string - The hook ID
	 */
	public static onLifecycleEvent(event: LifecycleEvent, callback: HookCallback): string {
		const hookId = LifecycleManager.registerHook(event, callback);
		
		if (devMode) {
			console.log(`🔗 Lifecycle hook registered for '${event}': ${hookId}`);
		}
		
		return hookId;
	}
	
	/**
	 * Trigger a lifecycle event
	 * @param event - The lifecycle event to trigger
	 * @param data - Optional data to pass to hooks
	 */
	public static triggerLifecycleEvent(event: LifecycleEvent, data?: any): void {
		LifecycleManager.triggerEvent(event, data);
		
		if (devMode) {
			console.log(`📡 Lifecycle event triggered: ${event}`);
		}
	}
	
	/**
	 * Remove a lifecycle hook
	 * @param hookId - The ID of the hook to remove
	 * @returns boolean indicating if hook was removed
	 */
	public static removeLifecycleHook(hookId: string): boolean {
		const removed = LifecycleManager.removeHook(hookId);
		
		if (devMode) {
			console.log(`🗑️ Lifecycle hook removed: ${hookId}`, removed ? 'Success' : 'Failed');
		}
		
		return removed;
	}
	
	/* ===== FEATURE MANAGEMENT METHODS ===== */
	
	/**
	 * Check if a feature is enabled
	 * @param featureName - Name of the feature to check
	 * @returns boolean indicating if feature is enabled
	 */
	public static isFeatureEnabled(featureName: string): boolean {
		const enabled = hasFeatureEnabled(featureName);
		
		if (devMode) {
			console.log(`🎯 Feature '${featureName}' enabled:`, enabled);
		}
		
		return enabled;
	}
	
	/**
	 * Enable or disable a feature
	 * @param featureName - Name of the feature to toggle
	 * @param enabled - Whether to enable or disable the feature
	 * @returns boolean indicating if toggle was successful
	 */
	public static toggleFeature(featureName: string, enabled?: boolean): boolean {
		const result = toggleFeature(featureName, enabled);
		
		if (devMode) {
			console.log(`🔄 Feature '${featureName}' toggled:`, result ? 'Success' : 'Failed');
		}
		
		return result;
	}
	
	/**
	 * Get all active features
	 * @returns Array of active FeatureConfig objects
	 */
	public static getActiveFeatures(): FeatureConfig[] {
		const features = getActiveFeatures();
		
		if (devMode) {
			console.log(`📋 Active features found: ${features.length}`);
		}
		
		return features;
	}
	
	/**
	 * Create a feature event listener
	 * @param featureName - Name of the feature to watch
	 * @param callback - Function to execute when feature state changes
	 * @returns string - The listener ID
	 */
	public static onFeatureChange(featureName: string, callback: (enabled: boolean) => void): string {
		const listenerId = FeatureManager.addEventListener(featureName, callback);
		
		if (devMode) {
			console.log(`🎯 Feature listener registered for '${featureName}': ${listenerId}`);
		}
		
		return listenerId;
	}
	
	/* ===== UTILITY METHODS ===== */
	
	/**
	 * Get plugin summary for reporting
	 * @returns Formatted plugin data ready for reporting or debugging
	 */
	public static getPluginSummary(): {
		config: PluginConfig;
		eventStats: EventData;
		activeFeatures: FeatureConfig[];
		timestamp: string;
	} {
		const summary = {
			config: this.getConfig(),
			eventStats: this.getEventStats(),
			activeFeatures: this.getActiveFeatures(),
			timestamp: new Date().toISOString()
		};
		
		if (devMode) {
			console.log('📋 Plugin Summary:', summary);
		}
		
		return summary;
	}
	
	/**
	 * Clear all plugin data
	 */
	public static clearData(): void {
		EventTracker.clearEvents();
		FeatureManager.resetFeatures();
		
		if (devMode) {
			console.log('🗑️ All plugin data cleared');
		}
	}
	
	/**
	 * Get all features (delegated to FeatureManager)
	 * @returns Map of all features
	 */
	public static getAllFeatures(): Map<string, FeatureConfig> {
		return FeatureManager.getAllFeatures();
	}
	
	/**
	 * Debug current plugin state
	 */
	public static debug(): void {
		console.group('🔍 Plugin Debug Information');
		console.log('Configuration:', this.getConfig());
		console.log('Event Statistics:', this.getEventStats());
		console.log('Recent Events:', this.getRecentEvents(10));
		console.log('Active Features:', this.getActiveFeatures());
		debugFeatureState();
		console.groupEnd();
	}
	
	/**
	 * Destroy the plugin instance and clean up resources
	 */
	public static destroy(): void {
		LifecycleManager.destroy();
		EventTracker.destroy();
		FeatureManager.destroy();
		ConfigManager.destroy();
		
		if (devMode) {
			console.log('💥 Plugin Service destroyed');
		}
	}
}

// Export the service class and re-export types for convenience
export default PluginService;
export { PluginService };
export type { 
	PluginConfig,
	ConfigResult,
	EventData,
	CustomEvent,
	LifecycleEvent,
	HookCallback,
	FeatureConfig,
	FeatureEvent
};