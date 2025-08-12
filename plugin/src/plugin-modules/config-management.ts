/**
 * Configuration Management Module
 * 
 * This module handles plugin configuration, settings, and preferences.
 * Customize the PluginConfig interface to match your plugin's specific needs.
 * 
 * Example use cases:
 * - User preferences
 * - API configuration
 * - Feature toggles
 * - Performance settings
 */

// Development mode flag
const devMode = false;

/**
 * Plugin Configuration Interface
 * Customize this to match your plugin's configuration needs
 */
export interface PluginConfig {
	// Core settings
	debug: boolean;
	version: string;
	enabled: boolean;
	
	// Feature toggles (examples - customize for your plugin)
	features: {
		autoTracking: boolean;
		persistence: boolean;
		notifications: boolean;
	};
	
	// API and integration settings (examples)
	api: {
		endpoint?: string;
		apiKey?: string;
		timeout: number;
	};
	
	// UI and behavior settings (examples)
	ui: {
		theme: 'light' | 'dark' | 'auto';
		language: string;
		showNotifications: boolean;
	};
	
	// Performance settings (examples)
	performance: {
		maxEvents: number;
		storageLimit: number;
		batchSize: number;
	};
	
	// Custom settings (add your own here)
	custom: Record<string, any>;
}

/**
 * Configuration operation result
 */
export interface ConfigResult {
	success: boolean;
	error?: string;
	config?: PluginConfig;
}

/**
 * Default configuration
 * Customize these defaults for your plugin
 */
const DEFAULT_CONFIG: PluginConfig = {
	debug: false,
	version: '1.0.0',
	enabled: true,
	
	features: {
		autoTracking: true,
		persistence: true,
		notifications: false
	},
	
	api: {
		timeout: 5000
	},
	
	ui: {
		theme: 'auto',
		language: 'en',
		showNotifications: true
	},
	
	performance: {
		maxEvents: 1000,
		storageLimit: 5000000, // 5MB
		batchSize: 50
	},
	
	custom: {}
};

/**
 * Configuration Manager Class
 * Manages plugin configuration and settings
 */
export class ConfigManager {
	private static config: PluginConfig = { ...DEFAULT_CONFIG };
	private static isInitialized: boolean = false;
	private static changeListeners: Array<(config: PluginConfig) => void> = [];

	/**
	 * Initialize configuration management
	 * @param initialConfig - Optional initial configuration to merge
	 */
	public static initialize(initialConfig?: Partial<PluginConfig>): void {
		if (this.isInitialized) return;

		// Load config from storage
		this.loadStoredConfig();
		
		// Merge with initial config if provided
		if (initialConfig) {
			this.config = this.mergeConfig(this.config, initialConfig);
		}
		
		// Validate configuration
		this.validateConfig();
		
		// Persist the validated config
		this.persistConfig();
		
		this.isInitialized = true;
		
		if (devMode) {
			console.log('⚙️ Config Manager initialized:', this.config);
		}
	}

	/**
	 * Get current configuration
	 * @returns Current PluginConfig
	 */
	public static getConfig(): PluginConfig {
		if (!this.isInitialized) {
			this.initialize();
		}
		return { ...this.config };
	}

	/**
	 * Update configuration
	 * @param newConfig - Partial configuration to merge
	 * @returns ConfigResult indicating success/failure
	 */
	public static updateConfig(newConfig: Partial<PluginConfig>): ConfigResult {
		if (!this.isInitialized) {
			this.initialize();
		}

		try {
			const oldConfig = { ...this.config };
			this.config = this.mergeConfig(this.config, newConfig);
			
			// Validate the updated config
			const validationResult = this.validateConfig();
			if (!validationResult.success) {
				// Revert on validation failure
				this.config = oldConfig;
				return validationResult;
			}
			
			// Persist the updated config
			this.persistConfig();
			
			// Notify listeners of config change
			this.notifyListeners();
			
			if (devMode) {
				console.log('⚙️ Configuration updated:', this.config);
			}

			return {
				success: true,
				config: { ...this.config }
			};
		} catch (error) {
			if (devMode) {
				console.error('❌ Failed to update config:', error);
			}
			return {
				success: false,
				error: error instanceof Error ? error.message : 'Unknown error'
			};
		}
	}

	/**
	 * Get a specific configuration value
	 * @param key - Dot-notation key (e.g., 'features.autoTracking')
	 * @returns The configuration value or undefined
	 */
	public static getValue<T>(key: string): T | undefined {
		if (!this.isInitialized) {
			this.initialize();
		}

		return this.getNestedValue(this.config, key) as T;
	}

	/**
	 * Set a specific configuration value
	 * @param key - Dot-notation key (e.g., 'features.autoTracking')
	 * @param value - The value to set
	 * @returns ConfigResult indicating success/failure
	 */
	public static setValue(key: string, value: any): ConfigResult {
		if (!this.isInitialized) {
			this.initialize();
		}

		try {
			const newConfig = { ...this.config };
			this.setNestedValue(newConfig, key, value);
			
			return this.updateConfig(newConfig);
		} catch (error) {
			if (devMode) {
				console.error('❌ Failed to set config value:', error);
			}
			return {
				success: false,
				error: error instanceof Error ? error.message : 'Unknown error'
			};
		}
	}

	/**
	 * Reset configuration to defaults
	 * @returns ConfigResult indicating success/failure
	 */
	public static resetToDefaults(): ConfigResult {
		try {
			this.config = { ...DEFAULT_CONFIG };
			this.persistConfig();
			this.notifyListeners();
			
			if (devMode) {
				console.log('🔄 Configuration reset to defaults');
			}

			return {
				success: true,
				config: { ...this.config }
			};
		} catch (error) {
			if (devMode) {
				console.error('❌ Failed to reset config:', error);
			}
			return {
				success: false,
				error: error instanceof Error ? error.message : 'Unknown error'
			};
		}
	}

	/**
	 * Register a config change listener
	 * @param callback - Function to call when config changes
	 * @returns Function to unregister the listener
	 */
	public static onChange(callback: (config: PluginConfig) => void): () => void {
		this.changeListeners.push(callback);
		
		// Return unregister function
		return () => {
			const index = this.changeListeners.indexOf(callback);
			if (index > -1) {
				this.changeListeners.splice(index, 1);
			}
		};
	}

	/**
	 * Destroy config manager and clean up
	 */
	public static destroy(): void {
		this.changeListeners = [];
		this.isInitialized = false;
		
		if (devMode) {
			console.log('💥 Config Manager destroyed');
		}
	}

	/* ===== PRIVATE HELPER METHODS ===== */

	/**
	 * Merge two configuration objects
	 */
	private static mergeConfig(base: PluginConfig, update: Partial<PluginConfig>): PluginConfig {
		return {
			...base,
			...update,
			features: { ...base.features, ...update.features },
			api: { ...base.api, ...update.api },
			ui: { ...base.ui, ...update.ui },
			performance: { ...base.performance, ...update.performance },
			custom: { ...base.custom, ...update.custom }
		};
	}

	/**
	 * Validate configuration
	 */
	private static validateConfig(): ConfigResult {
		try {
			// Add your own validation logic here
			if (this.config.performance.maxEvents < 1) {
				return { success: false, error: 'maxEvents must be greater than 0' };
			}
			
			if (this.config.performance.storageLimit < 1000) {
				return { success: false, error: 'storageLimit must be at least 1000 bytes' };
			}
			
			if (this.config.api.timeout < 1000) {
				return { success: false, error: 'API timeout must be at least 1000ms' };
			}

			return { success: true };
		} catch (error) {
			return {
				success: false,
				error: error instanceof Error ? error.message : 'Validation failed'
			};
		}
	}

	/**
	 * Load configuration from localStorage
	 */
	private static loadStoredConfig(): void {
		try {
			const stored = localStorage.getItem('plugin_config');
			if (stored) {
				const parsedConfig = JSON.parse(stored);
				this.config = this.mergeConfig(DEFAULT_CONFIG, parsedConfig);
			}
		} catch (error) {
			if (devMode) {
				console.warn('⚠️ Could not load stored config, using defaults:', error);
			}
			this.config = { ...DEFAULT_CONFIG };
		}
	}

	/**
	 * Persist configuration to localStorage
	 */
	private static persistConfig(): void {
		try {
			localStorage.setItem('plugin_config', JSON.stringify(this.config));
		} catch (error) {
			if (devMode) {
				console.warn('⚠️ Could not persist config:', error);
			}
		}
	}

	/**
	 * Notify all change listeners
	 */
	private static notifyListeners(): void {
		this.changeListeners.forEach(listener => {
			try {
				listener({ ...this.config });
			} catch (error) {
				if (devMode) {
					console.error('❌ Config change listener failed:', error);
				}
			}
		});
	}

	/**
	 * Get nested value using dot notation
	 */
	private static getNestedValue(obj: any, key: string): any {
		return key.split('.').reduce((current, prop) => current?.[prop], obj);
	}

	/**
	 * Set nested value using dot notation
	 */
	private static setNestedValue(obj: any, key: string, value: any): void {
		const keys = key.split('.');
		const lastKey = keys.pop();
		
		if (!lastKey) return;
		
		const target = keys.reduce((current, prop) => {
			if (!(prop in current)) {
				current[prop] = {};
			}
			return current[prop];
		}, obj);
		
		target[lastKey] = value;
	}
}