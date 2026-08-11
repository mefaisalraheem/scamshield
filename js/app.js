/**
 * ScamShield — Main Application
 * v1.0.0
 */

import { Utils } from './utils.js';
import { Detector } from './detector.js';
import { UI } from './ui.js';

(function main() {
    'use strict';

    // Initialize UI
    UI.init();

    // Get elements
    const { analyzeBtn, clearBtn, resetBtn, messageInput, urlInput } = UI.elements;

    // Analyze button
    analyzeBtn.addEventListener('click', () => {
        UI.triggerAnalyze();
    });

    // Enter key on inputs
    messageInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && e.ctrlKey) {
            e.preventDefault();
            UI.triggerAnalyze();
        }
    });

    urlInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            UI.triggerAnalyze();
        }
    });

    // Clear button
    clearBtn.addEventListener('click', () => {
        messageInput.value = '';
        urlInput.value = '';
        UI.elements.resultsSection.style.display = 'none';
        messageInput.focus();
    });

    // Reset button (in results)
    resetBtn.addEventListener('click', () => {
        UI.reset();
    });

    // Keyboard shortcut: Ctrl+Enter to analyze from anywhere
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            UI.triggerAnalyze();
        }
    });

    // Handle paste events for better UX
    messageInput.addEventListener('paste', () => {
        setTimeout(() => {
            if (messageInput.value.trim().length > 5) {
                UI.triggerAnalyze();
            }
        }, 100);
    });

    console.log('🛡️ ScamShield v1.0.0 loaded');
    console.log('🔍 Paste a suspicious message or URL to analyze.');
    console.log('⌨️  Press Ctrl+Enter to analyze.');
})();