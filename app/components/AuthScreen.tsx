'use client';

import { useState, useEffect } from 'react';

interface AuthScreenProps {
    onAuth: () => void;
}

export default function AuthScreen({ onAuth }: AuthScreenProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [iconState, setIconState] = useState<'lock' | 'heart'>('lock');

    useEffect(() => {
        // Animate lock to heart transformation
        const timer = setTimeout(() => {
            setIconState('heart');
        }, 500);
        return () => clearTimeout(timer);
    }, []);

    const handleAuth = () => {
        setIsLoading(true);

        // Simulate auth process
        setTimeout(() => {
            onAuth();
        }, 2000);
    };

    return (
        <div className="screen">
            <div className="card" style={{ maxWidth: '500px', textAlign: 'center' }}>
                {/* Animated icon */}
                <div style={{
                    fontSize: '64px',
                    marginBottom: '32px',
                    animation: iconState === 'heart' ? 'heartbeat 1.5s ease-in-out infinite' : 'pulse 1s ease-in-out',
                    transition: 'all 0.5s ease'
                }}>
                    {iconState === 'lock' ? '🔒' : '💖'}
                </div>

                {/* Friendly copy */}
                <h2 style={{
                    fontSize: '28px',
                    fontWeight: '700',
                    color: '#333',
                    marginBottom: '16px',
                    lineHeight: '1.3'
                }}>
                    Just a quick permission
                </h2>

                <p style={{
                    fontSize: '16px',
                    color: '#666',
                    marginBottom: '40px',
                    lineHeight: '1.6',
                    padding: '0 20px'
                }}>
                    We&apos;ll analyze your dev style to find your red flag match 🚩
                    <br />
                    <span style={{ fontSize: '14px', opacity: '0.8' }}>
                        (No data is stored or shared)
                    </span>
                </p>

                {/* Auth button */}
                {!isLoading ? (
                    <button
                        className="btn-primary"
                        onClick={handleAuth}
                        style={{ width: '100%' }}
                    >
                        Authorize & Continue
                    </button>
                ) : (
                    <div style={{ padding: '20px' }}>
                        <div style={{
                            fontSize: '48px',
                            animation: 'heartbeat 1s ease-in-out infinite'
                        }}>
                            💗
                        </div>
                        <p className="loading-text" style={{ marginTop: '16px' }}>
                            Sprinkling some love…
                        </p>
                    </div>
                )}

                {/* Trust indicators */}
                <div style={{
                    marginTop: '32px',
                    fontSize: '12px',
                    color: '#999',
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '16px',
                    flexWrap: 'wrap'
                }}>
                    <span>🔒 Secure</span>
                    <span>🚫 No spam</span>
                    <span>✨ Just fun</span>
                </div>
            </div>
        </div>
    );
}
