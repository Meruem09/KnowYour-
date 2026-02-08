'use client';

import { useState, useEffect } from 'react';
import CustomDropdown from './CustomDropdown';

interface UsernameInputScreenProps {
    onSubmit: (username: string) => void;
}

export default function UsernameInputScreen({ onSubmit }: UsernameInputScreenProps) {
    const [role, setRole] = useState('');
    const [workStyle, setWorkStyle] = useState('');
    const [vibe, setVibe] = useState('');
    const [floatingHearts, setFloatingHearts] = useState<Array<{ id: number; x: number; y: number }>>([]);

    useEffect(() => {
        // Add floating hearts when selecting options
        if (role || workStyle || vibe) {
            const newHeart = {
                id: Date.now(),
                x: Math.random() * 80 + 10,
                y: Math.random() * 50 + 25
            };
            setFloatingHearts(prev => [...prev, newHeart]);

            // Remove heart after animation
            setTimeout(() => {
                setFloatingHearts(prev => prev.filter(h => h.id !== newHeart.id));
            }, 2000);
        }
    }, [role, workStyle, vibe]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (role && workStyle) {
            // Combine selections to create a unique identifier
            const userProfile = `${role}-${workStyle}-${vibe}`;
            onSubmit(userProfile);
        }
    };

    const isFormValid = role && workStyle;

    // Dropdown options
    const roleOptions = [
        { value: 'frontend', label: 'Frontend' },
        { value: 'backend', label: 'Backend' },
        { value: 'fullstack', label: 'Full Stack' },
        { value: 'student', label: 'Student' },
        { value: 'ml', label: 'ML / AI' },
        { value: 'devops', label: 'DevOps' }
    ];

    const workStyleOptions = [
        { value: 'solo', label: 'Solo' },
        { value: 'team', label: 'Team player' },
        { value: 'startup', label: 'Startup chaos' },
        { value: 'corporate', label: 'Corporate' }
    ];

    const vibeOptions = [
        { value: 'clean', label: 'Clean code' },
        { value: 'fast', label: 'Fast shipping' },
        { value: 'experiment', label: 'Experimenting' }
    ];

    return (
        <div className="screen">
            <div className="card" style={{ maxWidth: '550px', textAlign: 'center', position: 'relative' }}>
                {/* Floating hearts from typing */}
                {floatingHearts.map(heart => (
                    <div
                        key={heart.id}
                        style={{
                            position: 'absolute',
                            left: `${heart.x}%`,
                            top: `${heart.y}%`,
                            fontSize: '24px',
                            animation: 'floatSlow 2s ease-out forwards',
                            pointerEvents: 'none',
                            zIndex: 10
                        }}
                    >
                        💕
                    </div>
                ))}

                {/* Emoji */}
                <div style={{
                    fontSize: '64px',
                    marginBottom: '24px',
                    animation: 'float 4s ease-in-out infinite'
                }}>
                    👀💖
                </div>

                {/* Prompt */}
                <h2 style={{
                    fontSize: '32px',
                    fontWeight: '700',
                    color: '#333',
                    marginBottom: '16px',
                    lineHeight: '1.3'
                }}>
                    Tell us about your dev style
                </h2>

                <p style={{
                    fontSize: '16px',
                    color: '#666',
                    marginBottom: '40px'
                }}>
                    We&apos;ll reveal your red flags ✨
                </p>

                {/* Input form */}
                <form onSubmit={handleSubmit}>
                    {/* Role selector */}
                    <CustomDropdown
                        label="Your Role"
                        options={roleOptions}
                        value={role}
                        onChange={setRole}
                        placeholder="Select your role"
                    />

                    {/* Work style selector */}
                    <CustomDropdown
                        label="Work Style"
                        options={workStyleOptions}
                        value={workStyle}
                        onChange={setWorkStyle}
                        placeholder="Select your style"
                    />

                    {/* Vibe selector (optional) */}
                    <CustomDropdown
                        label="Your Vibe"
                        options={vibeOptions}
                        value={vibe}
                        onChange={setVibe}
                        placeholder="Select your vibe"
                        optional={true}
                    />

                    <button
                        type="submit"
                        className="btn-primary"
                        disabled={!isFormValid}
                        style={{
                            width: '100%',
                            opacity: isFormValid ? 1 : 0.5,
                            cursor: isFormValid ? 'pointer' : 'not-allowed'
                        }}
                    >
                        Reveal My Red Flags 🚩
                    </button>
                </form>

                {/* Hint */}
                <p style={{
                    marginTop: '24px',
                    fontSize: '14px',
                    color: '#999',
                    fontStyle: 'italic'
                }}>
                    Don&apos;t worry, this is completely anonymous 🤫
                </p>
            </div>
        </div>
    );
}
