'use client';

import { useState } from 'react';

interface ShareScreenProps {
    username: string;
    onShared: () => void;
}

export default function ShareScreen({ username, onShared }: ShareScreenProps) {
    const [showConfetti, setShowConfetti] = useState(false);

    const tweetText = `🚩 Just discovered my dev red flag 😭\nWhat's yours? Try it 👉 yourapp.link\n#DevLife #RedFlagDev`;

    const handleShare = () => {
        setShowConfetti(true);

        // Open Twitter intent
        const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
        window.open(twitterUrl, '_blank');

        // Transition to delight screen
        setTimeout(() => {
            onShared();
        }, 1500);
    };

    return (
        <div className="screen">
            {/* Confetti hearts */}
            {showConfetti && (
                <>
                    {[...Array(30)].map((_, i) => (
                        <div
                            key={i}
                            style={{
                                position: 'absolute',
                                left: `${Math.random() * 100}%`,
                                top: '-50px',
                                fontSize: `${20 + Math.random() * 20}px`,
                                animation: `confetti ${2 + Math.random() * 2}s ease-out ${Math.random() * 0.5}s forwards`,
                                opacity: 1
                            }}
                        >
                            {['💖', '💕', '💗', '💝', '💘'][Math.floor(Math.random() * 5)]}
                        </div>
                    ))}
                </>
            )}

            <div className="card" style={{ maxWidth: '600px', textAlign: 'center' }}>
                {/* Header */}
                <div style={{
                    fontSize: '56px',
                    marginBottom: '24px',
                    animation: 'bounce 1s ease-in-out infinite'
                }}>
                    💌
                </div>

                <h2 style={{
                    fontSize: '32px',
                    fontWeight: '700',
                    color: '#333',
                    marginBottom: '16px'
                }}>
                    Share Your Discovery!
                </h2>

                <p style={{
                    fontSize: '16px',
                    color: '#666',
                    marginBottom: '32px'
                }}>
                    Let others discover their red flags too ✨
                </p>

                {/* Tweet preview */}
                <div className="tweet-preview">
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        marginBottom: '12px',
                        gap: '8px'
                    }}>
                        <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            background: 'linear-gradient(135deg, #ff4081, #f50057)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '20px'
                        }}>
                            💖
                        </div>
                        <div style={{ textAlign: 'left' }}>
                            <div style={{ fontWeight: '600', fontSize: '14px' }}>You</div>
                            <div style={{ fontSize: '12px', color: '#999' }}>@you</div>
                        </div>
                    </div>

                    <div style={{
                        fontSize: '16px',
                        lineHeight: '1.5',
                        whiteSpace: 'pre-wrap',
                        textAlign: 'left',
                        color: '#333'
                    }}>
                        {tweetText}
                    </div>
                </div>

                {/* Share button */}
                <button
                    className="btn-primary"
                    onClick={handleShare}
                    style={{
                        width: '100%',
                        fontSize: '20px',
                        marginTop: '24px'
                    }}
                >
                    {showConfetti ? '🚩 Posting... 🚩' : 'Post My Red Flag 🚩'}
                </button>

                {/* Skip option */}
                <button
                    onClick={onShared}
                    style={{
                        marginTop: '16px',
                        background: 'none',
                        border: 'none',
                        color: '#999',
                        fontSize: '14px',
                        cursor: 'pointer',
                        textDecoration: 'underline'
                    }}
                >
                    Skip for now
                </button>
            </div>
        </div>
    );
}
