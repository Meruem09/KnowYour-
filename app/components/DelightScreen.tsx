'use client';

import { useEffect, useState } from 'react';

interface DelightScreenProps {
    onTryAgain: () => void;
}

export default function DelightScreen({ onTryAgain }: DelightScreenProps) {
    const [showFireworks, setShowFireworks] = useState(false);
    const [showFlowers, setShowFlowers] = useState(false);

    useEffect(() => {
        setShowFireworks(true);
        setTimeout(() => setShowFlowers(true), 500);
    }, []);

    return (
        <div className="screen" style={{ position: 'relative', overflow: 'hidden' }}>
            {/* Firework hearts */}
            {showFireworks && (
                <>
                    {[...Array(20)].map((_, i) => {
                        const angle = (i / 20) * 360;
                        const distance = 250 + Math.random() * 100;
                        return (
                            <div
                                key={`firework-${i}`}
                                style={{
                                    position: 'absolute',
                                    top: '50%',
                                    left: '50%',
                                    fontSize: '24px',
                                    animation: `none`,
                                    transform: `translate(-50%, -50%)`,
                                    opacity: 0
                                }}
                            >
                                <div
                                    style={{
                                        animation: `firework-${i} 1.5s ease-out forwards`,
                                        animationDelay: `${Math.random() * 0.5}s`
                                    }}
                                >
                                    💖
                                </div>
                                <style jsx>{`
                  @keyframes firework-${i} {
                    0% {
                      transform: translate(0, 0) scale(0);
                      opacity: 0;
                    }
                    50% {
                      opacity: 1;
                    }
                    100% {
                      transform: translate(
                        ${Math.cos(angle * Math.PI / 180) * distance}px,
                        ${Math.sin(angle * Math.PI / 180) * distance}px
                      ) scale(1);
                      opacity: 0;
                    }
                  }
                `}</style>
                            </div>
                        );
                    })}
                </>
            )}

            {/* Blooming flowers */}
            {showFlowers && (
                <>
                    {[...Array(12)].map((_, i) => (
                        <div
                            key={`flower-${i}`}
                            style={{
                                position: 'absolute',
                                bottom: '5%',
                                left: `${5 + i * 7.5}%`,
                                fontSize: '32px',
                                animation: `bloom 1.2s ease-out ${i * 0.08}s forwards`,
                                opacity: 0
                            }}
                        >
                            🌹
                        </div>
                    ))}
                </>
            )}

            <div className="card" style={{ maxWidth: '500px', textAlign: 'center', zIndex: 10 }}>
                {/* Success icon */}
                <div style={{
                    fontSize: '80px',
                    marginBottom: '24px',
                    animation: 'heartbeat 1.5s ease-in-out infinite'
                }}>
                    💖
                </div>

                {/* Message */}
                <h2 style={{
                    fontSize: '36px',
                    fontWeight: '800',
                    background: 'linear-gradient(135deg, #ff4081, #f50057)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    marginBottom: '16px'
                }}>
                    Red Flag Shared!
                </h2>

                <p style={{
                    fontSize: '18px',
                    color: '#666',
                    marginBottom: '40px'
                }}>
                    Knowledge is power. Boundaries are peace 😌❤️
                </p>

                {/* Action buttons */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <button
                        className="btn-primary"
                        onClick={onTryAgain}
                        style={{ width: '100%' }}
                    >
                        Try Again
                    </button>

                    <button
                        onClick={() => {
                            // Copy link functionality
                            navigator.clipboard.writeText('yourapp.link');
                            alert('Link copied! Share with your friends 💕');
                        }}
                        style={{
                            background: 'rgba(255, 64, 129, 0.1)',
                            color: '#f50057',
                            border: '2px solid #ff4081',
                            borderRadius: '50px',
                            padding: '16px 36px',
                            fontSize: '16px',
                            fontWeight: '600',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'rgba(255, 64, 129, 0.2)';
                            e.currentTarget.style.transform = 'translateY(-2px)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'rgba(255, 64, 129, 0.1)';
                            e.currentTarget.style.transform = 'translateY(0)';
                        }}
                    >
                        Send to a Friend 🎁
                    </button>
                </div>

                {/* Decorative hearts */}
                <div style={{
                    marginTop: '32px',
                    fontSize: '24px',
                    opacity: '0.6',
                    animation: 'float 3s ease-in-out infinite'
                }}>
                    💕 💝 💗 💖 💘 💓
                </div>
            </div>

            {/* Continuous sparkles */}
            {[...Array(15)].map((_, i) => (
                <div
                    key={`sparkle-${i}`}
                    className="sparkle-particle"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 2}s`,
                        position: 'absolute'
                    }}
                />
            ))}
        </div>
    );
}
