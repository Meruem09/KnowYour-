'use client';

import { useState } from 'react';
import LandingScreen from './components/LandingScreen';
import UsernameInputScreen from './components/UsernameInputScreen';
import MatchGenerationScreen from './components/MatchGenerationScreen';
import MatchResultScreen from './components/MatchResultScreen';
import ShareScreen from './components/ShareScreen';
import DelightScreen from './components/DelightScreen';
import FloatingBackground from './components/FloatingBackground';

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<string>('landing');
  const [username, setUsername] = useState<string>('');
  const [compatibility, setCompatibility] = useState<number>(0);

  const handleContinue = () => {
    setCurrentScreen('input');
  };

  const handleSubmitUsername = (user: string) => {
    setUsername(user);
    // Generate random compatibility score
    const score = Math.floor(Math.random() * 30) + 70; // 70-99%
    setCompatibility(score);
    setCurrentScreen('generating');

    // Show generation animation for 4 seconds
    setTimeout(() => {
      setCurrentScreen('result');
    }, 4000);
  };

  const handleShare = () => {
    setCurrentScreen('share');
  };

  const handleShared = () => {
    setCurrentScreen('delight');
  };

  const handleTryAgain = () => {
    setUsername('');
    setCompatibility(0);
    setCurrentScreen('input');
  };

  return (
    <>
      <FloatingBackground />

      {currentScreen === 'landing' && (
        <LandingScreen onContinue={handleContinue} />
      )}

      {currentScreen === 'input' && (
        <UsernameInputScreen onSubmit={handleSubmitUsername} />
      )}

      {currentScreen === 'generating' && (
        <MatchGenerationScreen />
      )}

      {/* Keep result screen mounted but hidden when on share screen */}
      <div style={{
        display: currentScreen === 'result' || currentScreen === 'share' ? 'block' : 'none',
        visibility: currentScreen === 'result' ? 'visible' : 'hidden',
        position: currentScreen === 'share' ? 'fixed' : 'relative',
        left: currentScreen === 'share' ? '-9999px' : 'auto'
      }}>
        {(currentScreen === 'result' || currentScreen === 'share') && (
          <MatchResultScreen
            username={username}
            compatibility={compatibility}
            onShare={handleShare}
          />
        )}
      </div>

      {currentScreen === 'share' && (
        <ShareScreen
          username={username}
          onShared={handleShared}
        />
      )}

      {currentScreen === 'delight' && (
        <DelightScreen onTryAgain={handleTryAgain} />
      )}
    </>
  );
}
