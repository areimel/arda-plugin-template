/**
 * Feature Management Module
 * 
 * This module manages plugin features and their states.
 * Customize the feature definitions to match your plugin's specific features.
 * 
 * Example use cases:
 * - Feature toggles/flags
 * - A/B testing
 * - Progressive feature rollout
 * - User permission-based features
 */

// Development mode flag
const devMode = false;

/**
 * Feature configuration
 */
export interface FeatureConfig {
	name: string;
	enabled: boolean;
	description?: string;
	version?: string;
	dependencies?: string[];
	metadata?: Record<string, any>;
}

/**
 * Feature event for listeners
 */
export interface FeatureEvent {
	featureName: string;
	enabled: boolean;
	timestamp: string;
	previousState?: boolean;
}

/**
 * Feature change listener callback
 */
type FeatureChangeCallback = (enabled: boolean, event: FeatureEvent) => void;

/**
 * Feature listener registration
 */
interface FeatureListener {
	id: string;
	featureName: string;
	callback: FeatureChangeCallback;
}

/**
 * Default features for the plugin
 * Customize these to match your plugin's features
 */
const DEFAULT_FEATURES: Record<string, FeatureConfig> = {
	'event-tracking': {
		name: 'event-tracking',
		enabled: true,
		description: 'Automatic event tracking functionality',
		version: '1.0.0'
	},
	'data-persistence': {
		name: 'data-persistence',
		enabled: true,
		description: 'Save data to local storage',
		version: '1.0.0'
	},
	'notifications': {
		name: 'notifications',
		enabled: false,
		description: 'User notifications and alerts',
		version: '1.0.0'
	},
	'debug-mode': {
		name: 'debug-mode',
		enabled: false,
		description: 'Enhanced debugging and logging',
		version: '1.0.0'
	},
	'api-integration': {
		name: 'api-integration',
		enabled: false,
		description: 'External API integration capabilities',
		version: '1.0.0',
		dependencies: ['data-persistence']
	}
};

/**
 * Feature Manager Class
 * Manages plugin features and their states
 */
export class FeatureManager {
	private static features: Map<string, FeatureConfig> = new Map();
	private static listeners: FeatureListener[] = [];
	private static isInitialized: boolean = false;
	private static listenerIdCounter: number = 0;

	/**
	 * Initialize feature management
	 */
	public static initialize(): void {
		if (this.isInitialized) return;

		// Load features from storage and merge with defaults
		this.loadStoredFeatures();
		
		// Validate feature dependencies
		this.validateDependencies();
		
		// Persist the validated features
		this.persistFeatures();
		
		this.isInitialized = true;
		
		if (devMode) {
			console.log('🎯 Feature Manager initialized with features:', 
				Array.from(this.features.keys()));
		}
	}

	/**
	 * Get all features
	 * @returns Map of all features
	 */
	public static getAllFeatures(): Map<string, FeatureConfig> {
		if (!this.isInitialized) {
			this.initialize();
		}
		
		// Return a copy to prevent external modification
		return new Map(this.features);
	}

	/**
	 * Get a specific feature configuration
	 * @param featureName - Name of the feature
	 * @returns FeatureConfig or undefined if not found
	 */
	public static getFeature(featureName: string): FeatureConfig | undefined {
		if (!this.isInitialized) {
			this.initialize();
		}
		
		const feature = this.features.get(featureName);
		return feature ? { ...feature } : undefined;
	}

	/**
	 * Check if a feature is enabled
	 * @param featureName - Name of the feature to check
	 * @returns boolean indicating if feature is enabled
	 */
	public static isEnabled(featureName: string): boolean {
		const feature = this.getFeature(featureName);
		return feature?.enabled || false;
	}

	/**
	 * Enable or disable a feature
	 * @param featureName - Name of the feature
	 * @param enabled - Whether to enable or disable
	 * @returns boolean indicating if operation was successful
	 */
	public static setEnabled(featureName: string, enabled: boolean): boolean {
		if (!this.isInitialized) {
			this.initialize();
		}

		const feature = this.features.get(featureName);
		if (!feature) {
			if (devMode) {
				console.warn(`⚠️ Feature '${featureName}' not found`);
			}
			return false;
		}

		const previousState = feature.enabled;
		
		// Check dependencies if enabling
		if (enabled && !this.checkDependencies(featureName)) {
			if (devMode) {
				console.warn(`⚠️ Cannot enable '${featureName}': dependencies not met`);
			}
			return false;
		}

		// Check if any features depend on this one if disabling
		if (!enabled && this.hasDependents(featureName)) {
			if (devMode) {
				console.warn(`⚠️ Cannot disable '${featureName}': other features depend on it`);
			}
			return false;
		}

		// Update feature state
		feature.enabled = enabled;
		this.features.set(featureName, feature);
		
		// Persist changes
		this.persistFeatures();
		
		// Notify listeners
		this.notifyListeners(featureName, enabled, previousState);
		
		if (devMode) {
			console.log(`🎯 Feature '${featureName}' ${enabled ? 'enabled' : 'disabled'}`);
		}

		return true;
	}

	/**
	 * Toggle a feature's enabled state
	 * @param featureName - Name of the feature to toggle
	 * @returns boolean indicating if operation was successful
	 */
	public static toggle(featureName: string): boolean {
		const feature = this.getFeature(featureName);
		if (!feature) return false;
		
		return this.setEnabled(featureName, !feature.enabled);
	}

	/**
	 * Add a new feature
	 * @param feature - Feature configuration to add
	 * @returns boolean indicating if feature was added
	 */
	public static addFeature(feature: FeatureConfig): boolean {
		if (!this.isInitialized) {
			this.initialize();
		}

		if (this.features.has(feature.name)) {
			if (devMode) {
				console.warn(`⚠️ Feature '${feature.name}' already exists`);
			}
			return false;
		}

		this.features.set(feature.name, { ...feature });
		this.persistFeatures();
		
		if (devMode) {
			console.log(`✅ Feature '${feature.name}' added`);
		}

		return true;
	}

	/**
	 * Remove a feature
	 * @param featureName - Name of the feature to remove
	 * @returns boolean indicating if feature was removed
	 */
	public static removeFeature(featureName: string): boolean {
		if (!this.isInitialized) {
			this.initialize();
		}

		// Check if any features depend on this one
		if (this.hasDependents(featureName)) {
			if (devMode) {
				console.warn(`⚠️ Cannot remove '${featureName}': other features depend on it`);
			}
			return false;
		}

		const removed = this.features.delete(featureName);
		if (removed) {
			this.persistFeatures();
			
			if (devMode) {
				console.log(`🗑️ Feature '${featureName}' removed`);
			}
		}

		return removed;
	}

	/**
	 * Add a feature change listener
	 * @param featureName - Name of the feature to watch
	 * @param callback - Function to call when feature state changes
	 * @returns Listener ID for later removal
	 */
	public static addEventListener(
		featureName: string, 
		callback: FeatureChangeCallback
	): string {
		const listenerId = `listener_${++this.listenerIdCounter}_${Date.now()}`;
		
		this.listeners.push({
			id: listenerId,
			featureName,
			callback
		});
		
		if (devMode) {
			console.log(`🎯 Feature listener added for '${featureName}': ${listenerId}`);
		}

		return listenerId;
	}

	/**
	 * Remove a feature change listener
	 * @param listenerId - ID of the listener to remove
	 * @returns boolean indicating if listener was removed
	 */
	public static removeEventListener(listenerId: string): boolean {
		const index = this.listeners.findIndex(listener => listener.id === listenerId);
		
		if (index > -1) {
			this.listeners.splice(index, 1);
			
			if (devMode) {
				console.log(`🗑️ Feature listener removed: ${listenerId}`);
			}
			return true;
		}

		return false;
	}

	/**
	 * Reset all features to default state
	 */
	public static resetFeatures(): void {
		this.features.clear();
		
		// Add default features
		for (const [name, config] of Object.entries(DEFAULT_FEATURES)) {
			this.features.set(name, { ...config });
		}
		
		this.persistFeatures();
		
		if (devMode) {
			console.log('🔄 Features reset to defaults');
		}
	}

	/**
	 * Destroy feature manager and clean up
	 */
	public static destroy(): void {
		this.listeners = [];
		this.features.clear();
		this.isInitialized = false;
		
		if (devMode) {
			console.log('💥 Feature Manager destroyed');
		}
	}

	/* ===== PRIVATE HELPER METHODS ===== */

	/**
	 * Load features from storage and merge with defaults
	 */
	private static loadStoredFeatures(): void {
		// Start with default features
		for (const [name, config] of Object.entries(DEFAULT_FEATURES)) {
			this.features.set(name, { ...config });
		}

		try {
			const stored = localStorage.getItem('plugin_features');
			if (stored) {
				const storedFeatures = JSON.parse(stored);
				
				// Merge stored features with defaults
				for (const [name, config] of Object.entries(storedFeatures)) {
					if (this.features.has(name)) {
						// Update existing feature with stored state
						const existingFeature = this.features.get(name)!;
						this.features.set(name, { ...existingFeature, ...(config as FeatureConfig) });
					} else {
						// Add new stored feature
						this.features.set(name, config as FeatureConfig);
					}
				}
			}
		} catch (error) {
			if (devMode) {
				console.warn('⚠️ Could not load stored features, using defaults:', error);
			}
		}
	}

	/**
	 * Persist features to storage
	 */
	private static persistFeatures(): void {
		try {
			const featuresObj = Object.fromEntries(this.features);
			localStorage.setItem('plugin_features', JSON.stringify(featuresObj));
		} catch (error) {
			if (devMode) {
				console.warn('⚠️ Could not persist features:', error);
			}
		}
	}

	/**
	 * Validate feature dependencies
	 */
	private static validateDependencies(): void {
		for (const [name, feature] of this.features.entries()) {
			if (feature.enabled && feature.dependencies) {
				for (const dep of feature.dependencies) {
					const depFeature = this.features.get(dep);
					if (!depFeature || !depFeature.enabled) {
						// Disable feature if dependencies aren't met
						feature.enabled = false;
						
						if (devMode) {
							console.warn(`⚠️ Disabled '${name}': dependency '${dep}' not available`);
						}
					}
				}
			}
		}
	}

	/**
	 * Check if feature dependencies are met
	 */
	private static checkDependencies(featureName: string): boolean {
		const feature = this.features.get(featureName);
		if (!feature || !feature.dependencies) return true;

		return feature.dependencies.every(dep => {
			const depFeature = this.features.get(dep);
			return depFeature && depFeature.enabled;
		});
	}

	/**
	 * Check if any features depend on the given feature
	 */
	private static hasDependents(featureName: string): boolean {
		for (const feature of this.features.values()) {
			if (feature.dependencies && feature.dependencies.includes(featureName) && feature.enabled) {
				return true;
			}
		}
		return false;
	}

	/**
	 * Notify listeners of feature state change
	 */
	private static notifyListeners(featureName: string, enabled: boolean, previousState?: boolean): void {
		const event: FeatureEvent = {
			featureName,
			enabled,
			timestamp: new Date().toISOString(),
			previousState
		};

		const relevantListeners = this.listeners.filter(
			listener => listener.featureName === featureName
		);

		relevantListeners.forEach(listener => {
			try {
				listener.callback(enabled, event);
			} catch (error) {
				if (devMode) {
					console.error(`❌ Feature listener failed for '${featureName}':`, error);
				}
			}
		});
	}
}

/* ===== CONVENIENCE FUNCTIONS ===== */

/**
 * Check if a feature is enabled
 * @param featureName - Name of the feature
 * @returns boolean indicating if feature is enabled
 */
export const hasFeatureEnabled = (featureName: string): boolean => {
	return FeatureManager.isEnabled(featureName);
};

/**
 * Toggle a feature
 * @param featureName - Name of the feature to toggle
 * @param enabled - Optional explicit state to set
 * @returns boolean indicating if operation was successful
 */
export const toggleFeature = (featureName: string, enabled?: boolean): boolean => {
	if (enabled !== undefined) {
		return FeatureManager.setEnabled(featureName, enabled);
	}
	return FeatureManager.toggle(featureName);
};

/**
 * Get all active features
 * @returns Array of enabled features
 */
export const getActiveFeatures = (): FeatureConfig[] => {
	const allFeatures = FeatureManager.getAllFeatures();
	return Array.from(allFeatures.values()).filter(feature => feature.enabled);
};

/**
 * Debug feature state
 */
export const debugFeatureState = (): void => {
	console.group('🎯 Feature State Debug');
	
	const allFeatures = FeatureManager.getAllFeatures();
	for (const [name, feature] of allFeatures.entries()) {
		console.log(`${feature.enabled ? '✅' : '❌'} ${name}:`, {
			enabled: feature.enabled,
			description: feature.description,
			version: feature.version,
			dependencies: feature.dependencies
		});
	}
	
	console.groupEnd();
};