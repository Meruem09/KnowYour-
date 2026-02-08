'use client';

import { useState, useEffect } from 'react';

export default function MatchGenerationScreen() {
    const [currentMessage, setCurrentMessage] = useState(0);
    const [showArrow, setShowArrow] = useState(false);
    const [showFlowers, setShowFlowers] = useState(false);

    const messages = [
        "Analyzing your workflow…",
        "Checking past trauma with teammates…",
        "Scanning commit history memories…",
        "🚩 Red flag detected"
    ];

    useEffect(() => {
        // Cycle through messages
        const messageInterval = setInterval(() => {
            setCurrentMessage(prev => (prev + 1) % messages.length);
        }, 1000);

        // Show arrow animation
        setTimeout(() => setShowArrow(true), 500);

        // Show flowers animation
        setTimeout(() => setShowFlowers(true), 1500);

        return () => clearInterval(messageInterval);
    }, [messages.length]);

    return (
        <div className="screen" style={{
            background: 'linear-gradient(135deg, #ffe0e8 0%, #ffd4a3 50%, #ffe0e8 100%)',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Spinning hearts */}
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                fontSize: '120px',
                animation: 'spin 3s linear infinite',
                opacity: '0.3'
            }}>
                💕💖💗
            </div>

            {/* Cupid arrow */}
            {showArrow && (
                <div style={{
                    position: 'absolute',
                    top: '30%',
                    fontSize: '48px',
                    animation: 'flyAcross 2s ease-in-out infinite'
                }}>
                    🏹
                </div>
            )}

            {/* Blooming flowers */}
            {showFlowers && (
                <>
                    {[...Array(8)].map((_, i) => (
                        <div
                            key={i}
                            style={{
                                position: 'absolute',
                                bottom: '10%',
                                left: `${10 + i * 10}%`,
                                fontSize: '36px',
                                animation: `bloom 1s ease-out ${i * 0.1}s forwards`,
                                opacity: 0
                            }}
                        >
                            🌹
                        </div>
                    ))}
                </>
            )}

            {/* Central content */}
            <div style={{
                textAlign: 'center',
                zIndex: 10,
                position: 'relative'
            }}>
                {/* Animated heart */}
                <div style={{
                    fontSize: '80px',
                    marginBottom: '32px',
                    animation: 'heartbeat 0.8s ease-in-out infinite'
                }}>
                    💗
                </div>

                {/* Cycling messages */}
                <h2 className="loading-text" style={{
                    fontSize: '32px',
                    fontWeight: '700',
                    marginBottom: '24px'
                }}>
                    {messages[currentMessage]}
                </h2>

                {/* Sparkle effect */}
                <div style={{
                    fontSize: '24px',
                    opacity: '0.8'
                }}>
                    ✨ ✨ ✨
                </div>
            </div>

            {/* Swirling hearts effect */}
            {[...Array(12)].map((_, i) => (
                <div
                    key={`swirl-${i}`}
                    style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        fontSize: '32px',
                        animation: `swirl 2s ease-out ${i * 0.15}s infinite`,
                        opacity: 0
                    }}
                >
                    💖
                </div>
            ))}
        </div>
    );
}
