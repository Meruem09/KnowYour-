'use client';

import { useEffect, useState } from 'react';

interface MatchResultScreenProps {
    username: string;
    compatibility: number;
    onShare: () => void;
}

export default function MatchResultScreen({ username, compatibility, onShare }: MatchResultScreenProps) {
    const [showCard, setShowCard] = useState(false);
    const [showReasons, setShowReasons] = useState(false);

    // Red flag types based on user profile
    const redFlagTypes = [
        {
            title: "You Work Directly on Main",
            explanation: "You break things silently and disappear when CI fails. Classic move."
        },
        {
            title: "You Think Documentation is Optional",
            explanation: "You write code only you understand, then ghost when teammates need help."
        },
        {
            title: "You're the 'It Works on My Machine' Dev",
            explanation: "Every bug report is met with 'weird, works fine for me' 🤷"
        },
        {
            title: "You Over-Refactor and Never Ship",
            explanation: "Still perfecting that function while the deadline passed 3 sprints ago."
        },
        {
            title: "You Just Console.log Everything",
            explanation: "You leave 47 console.logs in production and call it 'monitoring'."
        },
        {
            title: "You Don't Believe in Tests",
            explanation: "Tests are for people who don't trust their code. Spoiler: your code breaks."
        },
        {
            title: "You Copy-Paste from Stack Overflow",
            explanation: "You don't understand the code but hey, it compiles... sometimes."
        },
        {
            title: "You Create Merge Conflicts Everywhere",
            explanation: "You somehow create conflicts even when working on different files."
        },
        {
            title: "You're a Premature Optimizer",
            explanation: "You spend 3 days optimizing code that runs once a month."
        },
        {
            title: "You Schedule Too Many Meetings",
            explanation: "You call a meeting for everything. Even to discuss the next meeting."
        }
    ];

    // Select red flag based on username hash (deterministic but appears random)
    const getRedFlag = (profile: string) => {
        let hash = 0;
        for (let i = 0; i < profile.length; i++) {
            hash = ((hash << 5) - hash) + profile.charCodeAt(i);
            hash = hash & hash;
        }
        return redFlagTypes[Math.abs(hash) % redFlagTypes.length];
    };

    const redFlag = getRedFlag(username);

    useEffect(() => {
        // Animate card entrance
        setTimeout(() => setShowCard(true), 300);
        setTimeout(() => setShowReasons(true), 800);
    }, []);

    return (
        <div className="screen">
            <div
                id="result-card"
                className="valentine-card"
                style={{
                    maxWidth: '600px',
                    opacity: showCard ? 1 : 0,
                    transform: showCard ? 'scale(1)' : 'scale(0.8)',
                    transition: 'all 0.5s ease-out'
                }}
            >
                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <div style={{
                        fontSize: '48px',
                        marginBottom: '16px',
                        animation: 'heartbeat 1.5s ease-in-out infinite'
                    }}>
                        🚩
                    </div>

                    <h2 style={{
                        fontSize: '28px',
                        fontWeight: '700',
                        color: '#333',
                        marginBottom: '24px'
                    }}>
                        Your Red Flag Is…
                    </h2>

                    {/* Red Flag Type display */}
                    <div style={{
                        background: 'linear-gradient(135deg, #fff5f7, #ffffff)',
                        padding: '24px',
                        borderRadius: '20px',
                        marginBottom: '24px',
                        border: '2px solid #ffe0e8',
                        boxShadow: '0 8px 24px rgba(255, 64, 129, 0.15)'
                    }}>
                        <div style={{
                            fontSize: '24px',
                            fontWeight: '800',
                            color: '#f50057',
                            lineHeight: '1.3',
                            marginBottom: '16px'
                        }}>
                            {redFlag.title}
                        </div>
                        <div style={{
                            fontSize: '16px',
                            color: '#666',
                            lineHeight: '1.5'
                        }}>
                            {redFlag.explanation}
                        </div>
                    </div>

                    {/* Compatibility score */}
                    <div className="compatibility-badge">
                        🚩 {compatibility}% Red Flag Energy
                    </div>
                </div>

                {/* Footer line */}
                {showReasons && (
                    <div style={{ marginBottom: '32px', textAlign: 'center' }}>
                        <p style={{
                            fontSize: '16px',
                            color: '#999',
                            fontStyle: 'italic'
                        }}>
                            Self-awareness is the first step to growth ❤️
                        </p>
                    </div>
                )}

                {/* CTA */}
                <button
                    className="btn-primary"
                    onClick={onShare}
                    style={{ width: '100%', fontSize: '18px' }}
                >
                    Share My Red Flag 🚩
                </button>

                {/* Decorative elements */}
                <div style={{
                    marginTop: '24px',
                    textAlign: 'center',
                    fontSize: '20px',
                    opacity: '0.6',
                    animation: 'float 3s ease-in-out infinite'
                }}>
                    💕 💝 💗 💖 💘
                </div>
            </div>

            {/* Falling petals specific to this screen */}
            {[...Array(10)].map((_, i) => (
                <div
                    key={`petal-${i}`}
                    style={{
                        position: 'absolute',
                        left: `${Math.random() * 100}%`,
                        top: '-50px',
                        fontSize: '24px',
                        animation: `floatSlow ${10 + Math.random() * 5}s linear ${Math.random() * 3}s infinite`,
                        opacity: 0
                    }}
                >
                    🌸
                </div>
            ))}
        </div>
    );
}
