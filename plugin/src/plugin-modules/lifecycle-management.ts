/**
 * Lifecycle Management Module
 * 
 * This module manages plugin lifecycle events and hooks.
 * Customize the lifecycle events to match your plugin's specific needs.
 * 
 * Example use cases:
 * - Plugin initialization/destruction
 * - Feature activation/deactivation
 * - Data loading/saving
 * - External API connections
 */

// Development mode flag
const devMode = false;

/**
 * Plugin lifecycle events
 * Customize these events for your plugin's lifecycle
 */
export type LifecycleEvent = 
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

/**
 * Hook callback function type
 */
export type HookCallback = (data?: any) => void | Promise<void>;

/**
 * Hook configuration
 */
interface Hook {
	id: string;
	event: LifecycleEvent;
	callback: HookCallback;
	once: boolean;
	priority: number;
}

/**
 * Lifecycle Manager Class
 * Manages plugin lifecycle events and hooks
 */
export class LifecycleManager {
	private static hooks: Map<LifecycleEvent, Hook[]> = new Map();
	private static isInitialized: boolean = false;
	private static currentState: LifecycleEvent | null = null;
	private static hookIdCounter: number = 0;

	/**
	 * Initialize lifecycle management
	 */
	public static initialize(): void {
		if (this.isInitialized) return;

		// Initialize hook storage for all events
		this.initializeHookStorage();
		
		// Set initial state
		this.currentState = 'init';
		
		this.isInitialized = true;
		
		if (devMode) {
			console.log('🔄 Lifecycle Manager initialized');
		}

		// Trigger init event
		this.triggerEvent('init');
	}

	/**
	 * Register a lifecycle hook
	 * @param event - The lifecycle event to hook into
	 * @param callback - Function to execute when event occurs
	 * @param options - Optional hook configuration
	 * @returns Hook ID for later removal
	 */
	public static registerHook(
		event: LifecycleEvent, 
		callback: HookCallback,
		options: { once?: boolean; priority?: number } = {}
	): string {
		if (!this.isInitialized) {
			this.initialize();
		}

		const hookId = `hook_${++this.hookIdCounter}_${Date.now()}`;
		
		const hook: Hook = {
			id: hookId,
			event,
			callback,
			once: options.once || false,
			priority: options.priority || 0
		};

		// Add hook to the appropriate event array
		const eventHooks = this.hooks.get(event) || [];
		eventHooks.push(hook);
		
		// Sort by priority (higher priority first)
		eventHooks.sort((a, b) => b.priority - a.priority);
		
		this.hooks.set(event, eventHooks);
		
		if (devMode) {
			console.log(`🔗 Lifecycle hook registered: ${hookId} for event '${event}'`);
		}

		return hookId;
	}

	/**
	 * Remove a lifecycle hook
	 * @param hookId - The ID of the hook to remove
	 * @returns boolean indicating if hook was removed
	 */
	public static removeHook(hookId: string): boolean {
		let removed = false;

		// Search through all event hooks
		for (const [event, eventHooks] of this.hooks.entries()) {
			const index = eventHooks.findIndex(hook => hook.id === hookId);
			
			if (index > -1) {
				eventHooks.splice(index, 1);
				removed = true;
				
				if (devMode) {
					console.log(`🗑️ Lifecycle hook removed: ${hookId} from event '${event}'`);
				}
				break;
			}
		}

		return removed;
	}

	/**
	 * Trigger a lifecycle event
	 * @param event - The event to trigger
	 * @param data - Optional data to pass to hooks
	 */
	public static async triggerEvent(event: LifecycleEvent, data?: any): Promise<void> {
		if (!this.isInitialized && event !== 'init') {
			this.initialize();
		}

		// Update current state
		this.currentState = event;

		const eventHooks = this.hooks.get(event) || [];
		
		if (devMode && eventHooks.length > 0) {
			console.log(`📡 Triggering lifecycle event '${event}' with ${eventHooks.length} hooks`);
		}

		// Execute hooks in priority order
		const hooksToRemove: string[] = [];
		
		for (const hook of eventHooks) {
			try {
				await hook.callback(data);
				
				// Mark for removal if it's a once-only hook
				if (hook.once) {
					hooksToRemove.push(hook.id);
				}
			} catch (error) {
				if (devMode) {
					console.error(`❌ Lifecycle hook failed for event '${event}':`, error);
				}
			}
		}

		// Remove once-only hooks
		hooksToRemove.forEach(hookId => this.removeHook(hookId));
	}

	/**
	 * Get current lifecycle state
	 * @returns Current lifecycle event or null
	 */
	public static getCurrentState(): LifecycleEvent | null {
		return this.currentState;
	}

	/**
	 * Get all registered hooks for an event
	 * @param event - The event to get hooks for
	 * @returns Array of hooks for the event
	 */
	public static getHooksForEvent(event: LifecycleEvent): Hook[] {
		return [...(this.hooks.get(event) || [])];
	}

	/**
	 * Get all registered hooks
	 * @returns Map of all hooks by event
	 */
	public static getAllHooks(): Map<LifecycleEvent, Hook[]> {
		const hooksCopy = new Map<LifecycleEvent, Hook[]>();
		
		for (const [event, hooks] of this.hooks.entries()) {
			hooksCopy.set(event, [...hooks]);
		}
		
		return hooksCopy;
	}

	/**
	 * Clear all hooks for a specific event
	 * @param event - The event to clear hooks for
	 */
	public static clearHooksForEvent(event: LifecycleEvent): void {
		this.hooks.set(event, []);
		
		if (devMode) {
			console.log(`🗑️ All hooks cleared for event '${event}'`);
		}
	}

	/**
	 * Clear all hooks
	 */
	public static clearAllHooks(): void {
		this.hooks.clear();
		this.initializeHookStorage();
		
		if (devMode) {
			console.log('🗑️ All lifecycle hooks cleared');
		}
	}

	/**
	 * Destroy lifecycle manager and clean up
	 */
	public static destroy(): void {
		// Trigger destroy event before cleanup
		if (this.isInitialized) {
			this.triggerEvent('destroy');
		}

		this.clearAllHooks();
		this.currentState = null;
		this.isInitialized = false;
		
		if (devMode) {
			console.log('💥 Lifecycle Manager destroyed');
		}
	}

	/* ===== PRIVATE HELPER METHODS ===== */

	/**
	 * Initialize hook storage for all lifecycle events
	 */
	private static initializeHookStorage(): void {
		const events: LifecycleEvent[] = [
			'init', 'ready', 'start', 'stop', 'pause', 'resume',
			'destroy', 'error', 'config_change', 'feature_toggle',
			'data_load', 'data_save', 'api_connect', 'api_disconnect'
		];

		events.forEach(event => {
			if (!this.hooks.has(event)) {
				this.hooks.set(event, []);
			}
		});
	}
}

/* ===== CONVENIENCE FUNCTIONS ===== */

/**
 * Register a hook that runs only once
 * @param event - The lifecycle event
 * @param callback - Function to execute
 * @param priority - Optional priority (higher = earlier execution)
 * @returns Hook ID
 */
export const once = (
	event: LifecycleEvent, 
	callback: HookCallback, 
	priority?: number
): string => {
	return LifecycleManager.registerHook(event, callback, { once: true, priority });
};

/**
 * Register a high-priority hook
 * @param event - The lifecycle event
 * @param callback - Function to execute
 * @returns Hook ID
 */
export const onFirst = (event: LifecycleEvent, callback: HookCallback): string => {
	return LifecycleManager.registerHook(event, callback, { priority: 1000 });
};

/**
 * Register a low-priority hook
 * @param event - The lifecycle event
 * @param callback - Function to execute
 * @returns Hook ID
 */
export const onLast = (event: LifecycleEvent, callback: HookCallback): string => {
	return LifecycleManager.registerHook(event, callback, { priority: -1000 });
};

/**
 * Create a promise that resolves when a specific lifecycle event occurs
 * @param event - The lifecycle event to wait for
 * @returns Promise that resolves when event occurs
 */
export const waitForEvent = (event: LifecycleEvent): Promise<any> => {
	return new Promise((resolve) => {
		once(event, (data) => resolve(data));
	});
};