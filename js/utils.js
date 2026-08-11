/**
 * ScamShield — Utility Functions
 * v1.0.0
 */

export const Utils = {
    /**
     * Debounce a function call
     */
    debounce(fn, delay = 300) {
        let timer;
        return function (...args) {
            clearTimeout(timer);
            timer = setTimeout(() => fn.apply(this, args), delay);
        };
    },

    /**
     * Safely get an element by selector
     */
    $(selector, context = document) {
        return context.querySelector(selector);
    },

    /**
     * Safely get all elements by selector
     */
    $$(selector, context = document) {
        return [...context.querySelectorAll(selector)];
    },

    /**
     * Generate a random ID
     */
    uid() {
        return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    },

    /**
     * Truncate text with ellipsis
     */
    truncate(text, maxLen = 200) {
        if (!text) return '';
        if (text.length <= maxLen) return text;
        return text.slice(0, maxLen) + '…';
    },

    /**
     * Sanitize text for display (prevent XSS)
     */
    sanitize(text) {
        if (!text) return '';
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    },

    /**
     * Check if text looks like a URL
     */
    isURL(text) {
        try {
            const url = new URL(text.trim());
            return url.protocol === 'http:' || url.protocol === 'https:';
        } catch {
            return false;
        }
    },

    /**
     * Extract URLs from text
     */
    extractURLs(text) {
        const urlRegex = /https?:\/\/[^\s<>"']+/gi;
        return text.match(urlRegex) || [];
    },

    /**
     * Score to color mapping
     */
    scoreColor(score) {
        if (score < 30) return 'var(--color-success)';
        if (score < 60) return 'var(--color-warning)';
        return 'var(--color-danger)';
    },

    /**
     * Score to label mapping
     */
    scoreLabel(score) {
        if (score < 30) return 'Low Risk';
        if (score < 60) return 'Medium Risk';
        return 'High Risk';
    },

    /**
     * Score to CSS class
     */
    scoreClass(score) {
        if (score < 30) return 'low';
        if (score < 60) return 'medium';
        return 'high';
    },

    /**
     * Format percentage
     */
    percent(value) {
        return Math.round(Math.min(100, Math.max(0, value)));
    },

    /**
     * Sleep / delay
     */
    sleep(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    },
};

// Make available globally for inline scripts
window.Utils = Utils;