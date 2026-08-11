/**
 * ScamShield — UI Controller
 * v1.0.0
 */

import { Utils } from './utils.js';

export const UI = {
    elements: {},

    /**
     * Initialize all DOM references
     */
    init() {
        this.elements = {
            messageInput: Utils.$('#messageInput'),
            urlInput: Utils.$('#urlInput'),
            analyzeBtn: Utils.$('#analyzeBtn'),
            clearBtn: Utils.$('#clearBtn'),
            resetBtn: Utils.$('#resetBtn'),
            inputSection: Utils.$('#inputSection'),
            resultsSection: Utils.$('#resultsSection'),
            examplesSection: Utils.$('#examplesSection'),
            scoreNumber: Utils.$('#scoreNumber'),
            scoreRing: Utils.$('#scoreRing'),
            verdictBadge: Utils.$('#verdictBadge'),
            verdictDesc: Utils.$('#verdictDesc'),
            warningList: Utils.$('#warningList'),
            warningEmpty: Utils.$('#warningEmpty'),
            highlightedContent: Utils.$('#highlightedContent'),
            recommendations: Utils.$('#recommendations'),
            feedbackThanks: Utils.$('#feedbackThanks'),
            tabText: Utils.$('#tabText'),
            tabUrl: Utils.$('#tabUrl'),
            panelText: Utils.$('#panelText'),
            panelUrl: Utils.$('#panelUrl'),
        };

        this.setupTabs();
        this.setupExamples();
        this.setupFeedback();
        this.setupAutoAnalyze();
    },

    /**
     * Setup tab switching
     */
    setupTabs() {
        const { tabText, tabUrl, panelText, panelUrl } = this.elements;

        const switchTab = (tab) => {
            [tabText, tabUrl].forEach((t) => t.classList.toggle('active', t === tab));
            [panelText, panelUrl].forEach((p) => p.classList.toggle('active', p.id === `panel${tab.id.replace('tab', '')}`));
        };

        tabText.addEventListener('click', () => switchTab(tabText));
        tabUrl.addEventListener('click', () => switchTab(tabUrl));
    },

    /**
     * Setup example buttons
     */
    setupExamples() {
        const examples = {
            phishing: `Dear Customer,

We noticed unusual activity on your account. Please verify your identity immediately to avoid suspension.

Click here to confirm: http://secure-verify-account.com/login

If you don't respond within 24 hours, your account will be permanently closed.

Sincerely,
Security Team
Bank of America`,

            job: `CONGRATULATIONS! 🎉

You've been selected for a REMOTE Data Entry position!

✨ $35-$50/hour
✨ Flexible hours
✨ No experience required
✨ Work from home

Please send your full name, address, and SSN to:
hiring@careers-recruit.top

We will send your welcome package once we verify your identity.

Start today and earn up to $7,500/month!`,

            prize: `🎊 YOU ARE THE LUCKY WINNER! 🎊

You have won $1,000,000 in our International Lottery!

To claim your prize:
1. Send $100 processing fee via PayPal to: claim@prize-winners.net
2. Reply with your bank account details
3. Wait for your transfer

This is a limited time offer. Claim within 48 hours!

Congratulations!
Global Lottery Commission`,

            bank: `⚠️ URGENT SECURITY ALERT ⚠️

Your account has been flagged for suspicious activity.

Please login immediately to verify your identity:
https://chase-secure-verify.com/account

Failure to verify will result in account suspension.

If this was not you, please call us immediately at:
+1-800-555-0199

Chase Fraud Prevention Team`,
        };

        const buttons = Utils.$$('.example-btn');
        buttons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const key = btn.dataset.example;
                const text = examples[key];
                if (text) {
                    this.elements.messageInput.value = text;
                    this.elements.messageInput.focus();
                    this.triggerAnalyze();
                }
            });
        });
    },

    /**
     * Setup feedback buttons
     */
    setupFeedback() {
        const btns = Utils.$$('.feedback-btn');
        btns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const value = btn.dataset.value;
                this.elements.feedbackThanks.style.display = 'inline';
                btn.closest('.feedback-btns').querySelectorAll('.feedback-btn').forEach((b) => {
                    b.style.opacity = '0.5';
                    b.style.pointerEvents = 'none';
                });
                // Could send feedback to analytics here
                console.log(`[Feedback] User said: ${value}`);
            });
        });
    },

    /**
     * Setup auto-analyze with debounce
     */
    setupAutoAnalyze() {
        const { messageInput } = this.elements;
        const debounced = Utils.debounce(() => {
            if (messageInput.value.trim().length > 10) {
                this.triggerAnalyze();
            }
        }, 600);

        messageInput.addEventListener('input', debounced);
        this.elements.urlInput.addEventListener('input', debounced);
    },

    /**
     * Trigger analysis from current input
     */
    triggerAnalyze() {
        const isUrlTab = this.elements.tabUrl.classList.contains('active');
        const input = isUrlTab ? this.elements.urlInput.value : this.elements.messageInput.value;

        if (!input || input.trim().length < 2) {
            return;
        }

        // Show loading state
        this.elements.analyzeBtn.disabled = true;
        this.elements.analyzeBtn.innerHTML = '<span class="spinner"></span> Analyzing…';

        // Simulate async processing
        setTimeout(() => {
            this.performAnalysis(input, isUrlTab);
            this.elements.analyzeBtn.disabled = false;
            this.elements.analyzeBtn.innerHTML = '<span class="btn-icon">🔍</span> Analyze';
        }, 400);
    },

    /**
     * Perform analysis and render results
     */
    performAnalysis(input, isUrl) {
        let result;
        if (isUrl) {
            result = window.Detector.analyzeURL(input);
        } else {
            result = window.Detector.analyzeText(input);
        }

        this.renderResults(result);
    },

    /**
     * Render results to the UI
     */
    renderResults(result) {
        const { score, warnings, highlights, recommendations, verdict, warningCount } = result;

        // Show results section
        this.elements.resultsSection.style.display = 'block';
        this.elements.resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

        // Update score
        const scoreColor = Utils.scoreColor(score);
        this.elements.scoreNumber.textContent = score;
        this.elements.scoreRing.style.background = `conic-gradient(${scoreColor} 0% ${score}%, var(--color-border) ${score}% 100%)`;

        // Verdict
        const verdictClass = Utils.scoreClass(score);
        this.elements.verdictBadge.textContent = Utils.scoreLabel(score);
        this.elements.verdictBadge.className = `verdict-badge ${verdictClass}`;
        this.elements.verdictDesc.textContent = verdict;

        // Warnings
        const warningList = this.elements.warningList;
        const warningEmpty = this.elements.warningEmpty;
        warningList.innerHTML = '';

        if (warnings.length === 0) {
            warningList.style.display = 'none';
            warningEmpty.style.display = 'block';
        } else {
            warningList.style.display = 'flex';
            warningEmpty.style.display = 'none';

            warnings.slice(0, 8).forEach((w) => {
                const item = document.createElement('div');
                item.className = 'warning-item';
                item.innerHTML = `
                    <span class="warn-icon">${w.emoji || '⚠️'}</span>
                    <span class="warn-text">
                        <strong>${w.label}</strong>
                        ${w.matches ? ` — matched: "${w.matches.slice(0, 3).join(', ')}"` : ''}
                    </span>
                `;
                warningList.appendChild(item);
            });

            if (warnings.length > 8) {
                const more = document.createElement('div');
                more.className = 'warning-item';
                more.style.borderLeftColor = 'var(--color-text-muted)';
                more.innerHTML = `
                    <span class="warn-icon">…</span>
                    <span class="warn-text">+ ${warnings.length - 8} more warning(s) detected</span>
                `;
                warningList.appendChild(more);
            }
        }

        // Highlights
        const highlighted = this.elements.highlightedContent;
        if (highlights.length > 0) {
            let html = '';
            let lastIndex = 0;
            const sorted = highlights.sort((a, b) => a.index - b.index);

            // Get the original text from input
            const isUrl = this.elements.tabUrl.classList.contains('active');
            const text = isUrl ? this.elements.urlInput.value : this.elements.messageInput.value;

            sorted.forEach((h) => {
                // Add text before highlight
                const before = text.substring(lastIndex, h.index);
                html += Utils.sanitize(before);

                // Add highlighted text
                const highlightedText = text.substring(h.index, Math.min(h.end, text.length));
                html += `<span class="highlight" title="${Utils.sanitize(h.reason)}">${Utils.sanitize(highlightedText)}</span>`;

                lastIndex = Math.min(h.end, text.length);
            });

            // Add remaining text
            html += Utils.sanitize(text.substring(lastIndex));
            highlighted.innerHTML = html;
        } else {
            highlighted.innerHTML = `<p class="placeholder-text">No suspicious phrases highlighted. ${warnings.length === 0 ? 'The message appears clean.' : 'Warnings were detected at the pattern level but no specific phrases were highlighted.'}</p>`;
        }

        // Recommendations
        const recList = this.elements.recommendations;
        recList.innerHTML = '';

        const allRecs = [
            ...recommendations.do.map((r) => ({ text: r, type: 'do' })),
            ...recommendations.dont.map((r) => ({ text: r, type: 'dont' })),
        ];

        if (allRecs.length === 0) {
            const li = document.createElement('li');
            li.textContent = 'No specific recommendations available. Stay vigilant.';
            recList.appendChild(li);
        } else {
            allRecs.slice(0, 8).forEach((r) => {
                const li = document.createElement('li');
                li.className = r.type;
                const icon = r.type === 'do' ? '✅' : '❌';
                li.innerHTML = `<span class="rec-icon">${icon}</span> ${r.text}`;
                recList.appendChild(li);
            });
        }

        // Scroll to results
        this.elements.resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },

    /**
     * Reset the form to initial state
     */
    reset() {
        this.elements.messageInput.value = '';
        this.elements.urlInput.value = '';
        this.elements.resultsSection.style.display = 'none';
        this.elements.feedbackThanks.style.display = 'none';

        // Reset feedback buttons
        Utils.$$('.feedback-btn').forEach((b) => {
            b.style.opacity = '1';
            b.style.pointerEvents = 'auto';
        });

        // Focus on input
        this.elements.messageInput.focus();

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    },
};

// Make available globally
window.UI = UI;