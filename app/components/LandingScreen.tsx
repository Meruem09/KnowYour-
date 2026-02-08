'use client';

import { useState } from 'react';

interface LandingScreenProps {
    onContinue: () => void;
}

export default function LandingScreen({ onContinue }: LandingScreenProps) {
    const [isHovering, setIsHovering] = useState(false);

    return (
        <div className="screen">
            <div className="card" style={{ maxWidth: '500px', textAlign: 'center' }}>
                {/* Animated emoji */}
                <div style={{
                    fontSize: '80px',
                    marginBottom: '24px',
                    animation: 'heartbeat 1.5s ease-in-out infinite'
                }}>
                    💘
                </div>

                {/* Title */}
                <h1 style={{
                    fontSize: '42px',
                    fontWeight: '800',
                    background: 'linear-gradient(135deg, #ff4081, #f50057)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    marginBottom: '16px',
                    lineHeight: '1.2'
                }}>
                    🚩 Know Your Red Flags
                </h1>

                {/* Subtitle */}
                <p style={{
                    fontSize: '18px',
                    color: '#666',
                    marginBottom: '40px',
                    fontWeight: '500'
                }}>
                    We all have them... let&apos;s find yours 😌
                </p>

                {/* CTA Button */}
                <button
                    className="btn-primary"
                    onClick={onContinue}
                    onMouseEnter={() => setIsHovering(true)}
                    onMouseLeave={() => setIsHovering(false)}
                    style={{
                        width: '100%',
                        position: 'relative',
                        fontSize: '20px'
                    }}
                >
                    {isHovering ? '🚩 Discover My Red Flags 🚩' : 'Discover My Red Flags'}
                </button>

                {/* Decorative hearts */}
                <div style={{
                    marginTop: '32px',
                    fontSize: '24px',
                    opacity: '0.6',
                    animation: 'float 3s ease-in-out infinite'
                }}>
                    💕 💝 💗
                </div>
            </div>
        </div>
    );
}
