'use client';

import { useEffect, useState } from 'react';

export default function FloatingBackground() {
    const [particles, setParticles] = useState<Array<{
        id: number;
        type: 'heart' | 'petal';
        left: number;
        delay: number;
        duration: number;
    }>>([]);

    useEffect(() => {
        // Generate floating hearts and petals
        const newParticles: Array<{
            id: number;
            type: 'heart' | 'petal';
            left: number;
            delay: number;
            duration: number;
        }> = [];
        for (let i = 0; i < 20; i++) {
            newParticles.push({
                id: i,
                type: Math.random() > 0.5 ? 'heart' : 'petal',
                left: Math.random() * 100,
                delay: Math.random() * 10,
                duration: 15 + Math.random() * 10,
            });
        }
        setParticles(newParticles);
    }, []);

    return (
        <div className="floating-hearts">
            {particles.map((particle) => (
                <div
                    key={particle.id}
                    className={particle.type}
                    style={{
                        left: `${particle.left}%`,
                        animationDelay: `${particle.delay}s`,
                        animationDuration: `${particle.duration}s`,
                    }}
                >
                    {particle.type === 'heart' ? '💖' : '🌸'}
                </div>
            ))}

            {/* Sparkles */}
            {[...Array(15)].map((_, i) => (
                <div
                    key={`sparkle-${i}`}
                    className="sparkle-particle"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 2}s`,
                    }}
                />
            ))}
        </div>
    );
}
