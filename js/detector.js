/**
 * ScamShield — Scam Detection Engine
 * v1.0.0
 */

import { Utils } from './utils.js';

export const Detector = {
    /**
     * Comprehensive scam warning signs database
     */
    patterns: {
        urgency: {
            keywords: [
                'urgent', 'immediately', 'as soon as possible', 'act now',
                'limited time', 'expires', 'deadline', 'hurry', 'last chance',
                'don\'t delay', 'immediate action', 'time sensitive',
                'within 24 hours', 'today only', 'while supplies last',
            ],
            weight: 15,
            label: 'Urgency / Pressure',
            emoji: '⏰',
        },
        personalInfo: {
            keywords: [
                'verify your account', 'confirm your identity', 'update your information',
                'social security', 'ssn', 'bank account', 'credit card',
                'date of birth', 'mother\'s maiden', 'password', 'pin number',
                'tax id', 'national id', 'passport number', 'driver license',
                'provide your', 'enter your', 'submit your',
            ],
            weight: 20,
            label: 'Requests Personal Information',
            emoji: '🔐',
        },
        suspiciousUrl: {
            keywords: [
                'bit.ly', 'tinyurl', 'goo.gl', 'shorturl', 'ow.ly',
                'click here', 'link below', 'this link', 'visit our website',
                'login page', 'secure link', 'verify here',
            ],
            weight: 18,
            label: 'Suspicious URL / Link',
            emoji: '🔗',
        },
        payment: {
            keywords: [
                'payment', 'pay', 'money', 'bank transfer', 'wire transfer',
                'western union', 'moneygram', 'gift card', 'itunes card',
                'google play card', 'steam card', 'paypal', 'zelle',
                'crypto', 'bitcoin', 'eth', 'usdt', 'deposit',
                'send money', 'pay now', 'payment required',
            ],
            weight: 18,
            label: 'Unusual Payment Request',
            emoji: '💰',
        },
        prize: {
            keywords: [
                'win', 'winner', 'won', 'prize', 'reward', 'jackpot',
                'lottery', 'inheritance', 'unclaimed', 'billion',
                'congratulations', 'you have won', 'claim your prize',
                'free gift', 'exclusive offer', 'limited reward',
            ],
            weight: 12,
            label: 'Prize / Lottery / Inheritance',
            emoji: '🏆',
        },
        impersonation: {
            keywords: [
                'bank of', 'credit union', 'irs', 'usps', 'fedex', 'dhl',
                'microsoft', 'apple', 'amazon', 'paypal', 'netflix',
                'att', 'verizon', 'usaa', 'chase', 'wells fargo',
                'official', 'government', 'federal', 'state tax',
            ],
            weight: 10,
            label: 'Impersonation Attempt',
            emoji: '🎭',
        },
        grammar: {
            keywords: [
                'kindly', 'do the needful', 'revert back', 'myself',
                'am having', 'we are happy to inform', 'this is to inform',
                'your kind attention', 'please be informed',
                'avoiding', 'scam', 'fraud', 'phishing',
            ],
            weight: 5,
            label: 'Suspicious Language / Grammar',
            emoji: '📝',
        },
        threat: {
            keywords: [
                'suspend', 'deactivate', 'close', 'terminate', 'freeze',
                'account will be closed', 'legal action', 'lawsuit',
                'arrest', 'police', 'jail', 'penalty', 'fine',
                'immediate response required', 'failure to comply',
            ],
            weight: 12,
            label: 'Threat / Intimidation',
            emoji: '⚠️',
        },
        fakeJob: {
            keywords: [
                'remote work', 'work from home', 'flexible hours',
                'no experience', 'high income', 'earn daily', 'passive income',
                'online job', 'data entry', 'mystery shopper', 'reshipping',
                'salary', 'offer letter', 'recruitment', 'hiring immediately',
            ],
            weight: 8,
            label: 'Job Offer / Employment Scam',
            emoji: '💼',
        },
        tooGood: {
            keywords: [
                'guaranteed', 'risk free', '100% safe', 'no fees',
                'free', 'bonus', 'extra', 'discount', 'promo code',
                'exclusive deal', 'once in a lifetime',
            ],
            weight: 8,
            label: '"Too Good To Be True"',
            emoji: '✨',
        },
    },

    /**
     * Domain reputation (static list of known suspicious domains)
     */
    suspiciousDomains: [
        'bit.ly', 'tinyurl', 'goo.gl', 'ow.ly', 'shorturl.at',
        'tiny.cc', 'is.gd', 'buff.ly', 'cutt.ly', 'shorte.st',
        'rebrand.ly', 't.co', 'tiny.one', 'clck.ru', 'v.gd',
        'scam', 'phish', 'fake', 'fraud', 'hack',
    ],

    /**
     * Analyze a text message for scam warning signs
     */
    analyzeText(text) {
        if (!text || text.trim().length < 3) {
            return {
                score: 0,
                warnings: [],
                highlights: [],
                recommendations: {
                    do: ['Enter a message or URL to analyze'],
                    dont: [],
                },
                verdict: 'No input provided',
            };
        }

        const normalized = text.toLowerCase();
        const warnings = [];
        const highlights = [];

        // Check each pattern
        for (const [key, pattern] of Object.entries(this.patterns)) {
            const found = pattern.keywords.filter((kw) => normalized.includes(kw));
            if (found.length > 0) {
                warnings.push({
                    key,
                    label: pattern.label,
                    emoji: pattern.emoji,
                    weight: pattern.weight,
                    matches: found,
                    count: found.length,
                });

                // Collect highlights
                found.forEach((kw) => {
                    const index = normalized.indexOf(kw);
                    if (index !== -1) {
                        highlights.push({
                            text: kw,
                            index,
                            end: index + kw.length,
                            reason: pattern.label,
                        });
                    }
                });
            }
        }

        // Check for suspicious domains in URLs
        const urls = Utils.extractURLs(text);
        let hasSuspiciousDomain = false;
        for (const url of urls) {
            try {
                const parsed = new URL(url);
                const domain = parsed.hostname.toLowerCase().replace(/^www\./, '');
                for (const badDomain of this.suspiciousDomains) {
                    if (domain.includes(badDomain) || domain.endsWith(badDomain)) {
                        hasSuspiciousDomain = true;
                        warnings.push({
                            key: 'suspicious_domain',
                            label: 'Suspicious Domain Detected',
                            emoji: '🚫',
                            weight: 25,
                            matches: [domain],
                            count: 1,
                        });
                        highlights.push({
                            text: url,
                            index: text.indexOf(url),
                            end: text.indexOf(url) + url.length,
                            reason: `Suspicious domain: ${domain}`,
                        });
                        break;
                    }
                }
            } catch {
                // Invalid URL, ignore
            }
        }

        // Calculate score
        let totalWeight = 0;
        let maxWeight = 0;
        for (const w of warnings) {
            totalWeight += w.weight * Math.min(w.count, 3);
            maxWeight += w.weight * 3;
        }

        // Base score
        const rawScore = maxWeight > 0 ? (totalWeight / maxWeight) * 100 : 0;
        const score = Math.min(100, Math.max(0, rawScore));

        // Normalize score with some non-linear scaling for better distribution
        const finalScore = Math.min(100, Math.max(0, score * 1.1 + 5));

        // Generate recommendations
        const recommendations = this.generateRecommendations(warnings, score);

        // Verdict
        let verdict;
        if (finalScore < 30) {
            verdict = 'Low risk — No major warning signs detected. Stay alert.';
        } else if (finalScore < 60) {
            verdict = 'Medium risk — Some warning signs present. Proceed with caution.';
        } else {
            verdict = 'High risk — Strong indicators of a scam. Do not engage.';
        }

        return {
            score: Math.round(finalScore),
            warnings: warnings.sort((a, b) => b.weight * b.count - a.weight * a.count),
            highlights: highlights.sort((a, b) => a.index - b.index),
            recommendations,
            verdict,
            warningCount: warnings.length,
            hasWarning: warnings.length > 0,
        };
    },

    /**
     * Generate actionable recommendations based on warnings
     */
    generateRecommendations(warnings, score) {
        const doList = [];
        const dontList = [];

        // Always include base recommendations
        doList.push('Verify through the official website or app directly (don\'t use links in the message)');
        doList.push('Contact the organization using a verified phone number from their official website');

        if (score < 30) {
            doList.push('Continue with caution, but remain vigilant');
        }

        if (score >= 30) {
            dontList.push('Don\'t click any links in the message');
            dontList.push('Don\'t reply or engage with the sender');
        }

        if (score >= 50) {
            dontList.push('Don\'t share any personal or financial information');
            dontList.push('Don\'t send money or make any payment');
            doList.push('Report the message to the relevant platform (SMS, email, WhatsApp)');
            doList.push('Forward suspicious emails to report@phishing.gov.uk or reportphishing@apwg.org');
        }

        if (score >= 70) {
            dontList.push('Don\'t call any phone numbers provided in the message');
            doList.push('Block the sender immediately');
            doList.push('If you\'ve engaged, contact your bank/credit card company immediately');
        }

        // Job-specific
        if (warnings.some((w) => w.key === 'fakeJob')) {
            doList.push('Research the company on LinkedIn and Glassdoor');
            doList.push('Verify the recruiter\'s email domain matches the company');
            dontList.push('Don\'t pay any fees for a job application or training');
            dontList.push('Don\'t provide your SSN or bank details until after formal hiring');
        }

        // Payment-specific
        if (warnings.some((w) => w.key === 'payment')) {
            doList.push('Use a credit card (not debit) for better fraud protection if you must pay');
            dontList.push('Don\'t use gift cards, wire transfers, or cryptocurrency for payments');
        }

        // URL-specific
        if (warnings.some((w) => w.key === 'suspiciousUrl' || w.key === 'suspicious_domain')) {
            doList.push('Hover over links (on desktop) to see the actual destination before clicking');
            doList.push('Use a URL expander to see where shortened links go');
            dontList.push('Don\'t enter login credentials on pages you reached via a link in this message');
        }

        // De-duplicate and limit
        const uniqueDo = [...new Set(doList)].slice(0, 6);
        const uniqueDont = [...new Set(dontList)].slice(0, 6);

        return { do: uniqueDo, dont: uniqueDont };
    },

    /**
     * Analyze a URL specifically
     */
    analyzeURL(url) {
        const trimmed = url.trim();
        if (!trimmed) {
            return {
                score: 0,
                warnings: [],
                highlights: [],
                recommendations: { do: ['Enter a URL to analyze'], dont: [] },
                verdict: 'No URL provided',
                warningCount: 0,
                hasWarning: false,
            };
        }

        // Use the same text analysis but with URL-focused patterns
        const result = this.analyzeText(trimmed);

        // Add URL-specific warnings
        try {
            const parsed = new URL(trimmed);
            const domain = parsed.hostname;

            // Check for IP address in URL
            if (/^(\d{1,3}\.){3}\d{1,3}$/.test(domain)) {
                result.warnings.push({
                    key: 'ip_url',
                    label: 'URL uses IP address instead of domain name',
                    emoji: '🌐',
                    weight: 30,
                    matches: [domain],
                    count: 1,
                });
                result.score = Math.min(100, result.score + 20);
            }

            // Check for very long domain (subdomain stacking)
            if (domain.split('.').filter(Boolean).length > 4) {
                result.warnings.push({
                    key: 'long_domain',
                    label: 'Unusually long domain (potential subdomain trick)',
                    emoji: '🔀',
                    weight: 15,
                    matches: [domain],
                    count: 1,
                });
                result.score = Math.min(100, result.score + 10);
            }

            // Check for suspicious TLDs
            const tld = domain.split('.').pop() || '';
            const suspiciousTLDs = ['tk', 'ml', 'ga', 'cf', 'click', 'top', 'xyz', 'club', 'online', 'site', 'fun'];
            if (suspiciousTLDs.includes(tld.toLowerCase())) {
                result.warnings.push({
                    key: 'suspicious_tld',
                    label: `Suspicious top-level domain (.${tld})`,
                    emoji: '🚩',
                    weight: 15,
                    matches: [tld],
                    count: 1,
                });
                result.score = Math.min(100, result.score + 10);
            }

            // Check for mismatched brand names (e.g., "paypal.security.verify.com")
            const brandNames = ['paypal', 'amazon', 'apple', 'microsoft', 'google', 'netflix', 'chase', 'wellsfargo'];
            let brandMismatch = false;
            for (const brand of brandNames) {
                if (trimmed.toLowerCase().includes(brand) && !domain.includes(brand)) {
                    brandMismatch = true;
                    result.warnings.push({
                        key: 'brand_mismatch',
                        label: `Brand name "${brand}" mentioned but domain doesn't match`,
                        emoji: '🎭',
                        weight: 25,
                        matches: [brand],
                        count: 1,
                    });
                    result.score = Math.min(100, result.score + 20);
                    break;
                }
            }

            // Recalculate final score
            result.score = Math.min(100, Math.round(result.score));

        } catch {
            // Invalid URL - already handled by text analysis
        }

        // Update verdict based on new score
        if (result.score < 30) {
            result.verdict = 'Low risk — URL appears relatively safe. Still be cautious.';
        } else if (result.score < 60) {
            result.verdict = 'Medium risk — This URL has some suspicious characteristics. Proceed with caution.';
        } else {
            result.verdict = 'High risk — Strong indicators this URL is dangerous. Do not visit.';
        }

        // Regenerate recommendations
        result.recommendations = this.generateRecommendations(result.warnings, result.score);
        result.hasWarning = result.warnings.length > 0;
        result.warningCount = result.warnings.length;

        return result;
    },
};

// Make available globally for inline scripts
window.Detector = Detector;