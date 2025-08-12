/**
 * Event Tracking Module
 * 
 * This module provides event tracking functionality for your plugin.
 * Replace this example implementation with your specific event tracking needs.
 * 
 * Example use cases:
 * - User interaction tracking
 * - Performance monitoring
 * - Feature usage analytics
 * - Custom business events
 */

// Development mode flag
const devMode = false;

/**
 * Structure for custom events tracked by the plugin
 */
export interface CustomEvent {
	id: string;
	name: string;
	data?: Record<string, any>;
	timestamp: string;
	sessionId: string;
}

/**
 * Event statistics and summary data
 */
export interface EventData {
	totalEvents: number;
	uniqueEvents: number;
	sessionEvents: number;
	lastEventTime?: string;
	topEvents: Array<{ name: string; count: number; }>;
}

/**
 * Event Tracker Class
 * Manages event collection, storage, and retrieval
 */
export class EventTracker {
	private static events: CustomEvent[] = [];
	private static sessionId: string = '';
	private static isInitialized: boolean = false;

	/**
	 * Initialize the event tracking system
	 */
	public static initialize(): void {
		if (this.isInitialized) return;

		// Generate session ID
		this.sessionId = this.generateSessionId();
		
		// Load existing events from storage (optional)
		this.loadStoredEvents();
		
		// Setup automatic page event tracking (example)
		this.setupAutomaticTracking();
		
		this.isInitialized = true;
		
		if (devMode) {
			console.log('📊 Event Tracker initialized with session:', this.sessionId);
		}
	}

	/**
	 * Track a custom event
	 * @param eventName - Name of the event
	 * @param data - Optional event data
	 * @returns boolean indicating success
	 */
	public static track(eventName: string, data?: Record<string, any>): boolean {
		if (!this.isInitialized) {
			this.initialize();
		}

		try {
			const event: CustomEvent = {
				id: this.generateEventId(),
				name: eventName,
				data: data || {},
				timestamp: new Date().toISOString(),
				sessionId: this.sessionId
			};

			this.events.push(event);
			
			// Store in localStorage for persistence (optional)
			this.persistEvents();
			
			if (devMode) {
				console.log('📊 Event tracked:', event);
			}

			return true;
		} catch (error) {
			if (devMode) {
				console.error('❌ Failed to track event:', error);
			}
			return false;
		}
	}

	/**
	 * Get recent events
	 * @param limit - Maximum number of events to return
	 * @returns Array of recent events
	 */
	public static getRecentEvents(limit: number = 50): CustomEvent[] {
		return this.events
			.slice(-limit)
			.reverse(); // Most recent first
	}

	/**
	 * Check if a specific event has occurred
	 * @param eventName - Name of the event to check
	 * @returns boolean indicating if event occurred
	 */
	public static hasEventOccurred(eventName: string): boolean {
		return this.events.some(event => event.name === eventName);
	}

	/**
	 * Get event statistics
	 * @returns EventData with statistics
	 */
	public static getStats(): EventData {
		const eventCounts = new Map<string, number>();
		
		// Count events by name
		this.events.forEach(event => {
			const count = eventCounts.get(event.name) || 0;
			eventCounts.set(event.name, count + 1);
		});

		// Get top events
		const topEvents = Array.from(eventCounts.entries())
			.map(([name, count]) => ({ name, count }))
			.sort((a, b) => b.count - a.count)
			.slice(0, 5);

		// Session events (current session only)
		const sessionEvents = this.events.filter(
			event => event.sessionId === this.sessionId
		).length;

		return {
			totalEvents: this.events.length,
			uniqueEvents: eventCounts.size,
			sessionEvents,
			lastEventTime: this.events.length > 0 ? this.events[this.events.length - 1].timestamp : undefined,
			topEvents
		};
	}

	/**
	 * Clear all events
	 */
	public static clearEvents(): void {
		this.events = [];
		this.clearStoredEvents();
		
		if (devMode) {
			console.log('🗑️ All events cleared');
		}
	}

	/**
	 * Destroy event tracker and clean up
	 */
	public static destroy(): void {
		this.clearEvents();
		this.isInitialized = false;
		
		if (devMode) {
			console.log('💥 Event Tracker destroyed');
		}
	}

	/* ===== PRIVATE HELPER METHODS ===== */

	/**
	 * Generate a unique session ID
	 */
	private static generateSessionId(): string {
		return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
	}

	/**
	 * Generate a unique event ID
	 */
	private static generateEventId(): string {
		return `event_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
	}

	/**
	 * Setup automatic event tracking
	 * This is an example - customize based on your plugin's needs
	 */
	private static setupAutomaticTracking(): void {
		// Example: Track page visibility changes
		document.addEventListener('visibilitychange', () => {
			this.track('page_visibility_change', {
				visible: !document.hidden,
				timestamp: Date.now()
			});
		});

		// Example: Track window focus/blur
		window.addEventListener('focus', () => {
			this.track('window_focus');
		});

		window.addEventListener('blur', () => {
			this.track('window_blur');
		});

		// Track page load (if not already loaded)
		if (document.readyState === 'loading') {
			document.addEventListener('DOMContentLoaded', () => {
				this.track('dom_content_loaded');
			});
		} else {
			this.track('tracker_initialized_after_load');
		}

		if (devMode) {
			console.log('👀 Automatic event tracking setup complete');
		}
	}

	/**
	 * Load events from localStorage
	 */
	private static loadStoredEvents(): void {
		try {
			const stored = localStorage.getItem('plugin_events');
			if (stored) {
				this.events = JSON.parse(stored);
			}
		} catch (error) {
			if (devMode) {
				console.warn('⚠️ Could not load stored events:', error);
			}
		}
	}

	/**
	 * Persist events to localStorage
	 */
	private static persistEvents(): void {
		try {
			// Keep only recent events to avoid storage bloat
			const recentEvents = this.events.slice(-1000);
			localStorage.setItem('plugin_events', JSON.stringify(recentEvents));
		} catch (error) {
			if (devMode) {
				console.warn('⚠️ Could not persist events:', error);
			}
		}
	}

	/**
	 * Clear stored events from localStorage
	 */
	private static clearStoredEvents(): void {
		try {
			localStorage.removeItem('plugin_events');
		} catch (error) {
			if (devMode) {
				console.warn('⚠️ Could not clear stored events:', error);
			}
		}
	}
}

// Export convenience functions for direct use
export const trackEvent = (name: string, data?: Record<string, any>) => EventTracker.track(name, data);
export const getEvents = (limit?: number) => EventTracker.getRecentEvents(limit);
export const hasEvent = (name: string) => EventTracker.hasEventOccurred(name);