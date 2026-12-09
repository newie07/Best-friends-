/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, PhoneCall, ShieldAlert, HeartHandshake, Award, ArrowLeft } from 'lucide-react';

const FUNNY_MESSAGES = [
  "Choose wisely",
  "Are you sure about that?",
  "Wrong button, bestie!",
  "I know you don't mean that.",
  "Think again!",
  "Don't break my heart!",
  "Nice try!",
  "Error 404: No not found",
  "My lawyer advises against this"
];

const BESTIE_PERKS = [
  { icon: <HeartHandshake className="w-6 h-6 text-pink-500" />, title: "Being there for each other", desc: "No matter what happens, we've always got each other's backs." },
  { icon: <PhoneCall className="w-6 h-6 text-pink-500" />, title: "Long-distance FaceTime", desc: "Miles apart, but always just a call away for deep talks and laughs." },
  { icon: <ShieldAlert className="w-6 h-6 text-pink-500" />, title: "Zero Escaping", desc: "You signed the lifetime contract the day we met." },
  { icon: <Award className="w-6 h-6 text-pink-500" />, title: "Cheering each other on", desc: "Celebrating every win, big or small, from anywhere in the world." }
];

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [hasSaidYes, setHasSaidYes] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState<{ x: number; y: number } | null>(null);
  const [currentMsgIndex, setCurrentMsgIndex] = useState(0);
  const [showSpeechBubble, setShowSpeechBubble] = useState(false);
  const [hugCount, setHugCount] = useState(0);
  const [floatingHearts, setFloatingHearts] = useState<Array<{ id: number; left: number; size: number; duration: number; delay: number }>>([]);
  
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const bubbleTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Intro splash timer: 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  // Initialize floating background elements
  useEffect(() => {
    const hearts = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 24 + 12,
      duration: Math.random() * 6 + 6,
      delay: Math.random() * 5
    }));
    setFloatingHearts(hearts);
  }, []);

  // Move NO button away from cursor or touch
  const dodgeNoButton = (e?: React.MouseEvent | React.TouchEvent) => {
    if (hasSaidYes) return;

    const padding = 80;
    const maxX = window.innerWidth - 180;
    const maxY = window.innerHeight - 100;
    
    const randomX = Math.max(padding, Math.floor(Math.random() * (maxX - padding)));
    const randomY = Math.max(padding, Math.floor(Math.random() * (maxY - padding)));

    setNoButtonPos({ x: randomX, y: randomY });
    
    setCurrentMsgIndex((prev) => (prev + 1) % FUNNY_MESSAGES.length);
    setShowSpeechBubble(true);

    if (bubbleTimeoutRef.current) clearTimeout(bubbleTimeoutRef.current);
    bubbleTimeoutRef.current = setTimeout(() => {
      setShowSpeechBubble(false);
    }, 2200);
  };

  // Trigger grand celebration
  const handleYesClick = () => {
    setHasSaidYes(true);

    const duration = 4.5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

    const interval: NodeJS.Timeout = setInterval(() => {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) {
        return clearInterval(interval);
      }
      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#ec4899', '#f472b6', '#ffffff', '#db2777', '#fbcfe8']
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#ec4899', '#f472b6', '#ffffff', '#db2777', '#fbcfe8']
      });
    }, 250);
  };

  const randomInRange = (min: number, max: number) => {
    return Math.random() * (max - min) + min;
  };

  const handleHugClick = () => {
    setHugCount(prev => prev + 1);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.8 },
      colors: ['#ec4899', '#f472b6', '#ffffff']
    });
  };

  if (showIntro) {
    return (
      <div className="fixed inset-0 bg-pink-600 flex items-center justify-center z-50 animate-fade-in select-none">
        <div className="text-center px-4">
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-wide animate-pulse">
            To Ife Abraham
          </h1>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-between p-4 sm:p-6 overflow-x-hidden select-none">
      {/* Background Floating Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {floatingHearts.map((heart) => (
          <div
            key={heart.id}
            className="absolute animate-float opacity-30 text-pink-400 font-bold"
            style={{
              left: `${heart.left}%`,
              bottom: `-50px`,
              animationDuration: `${heart.duration}s`,
              animationDelay: `${heart.delay}s`,
              fontSize: `${heart.size}px`
            }}
          >
            ♥
          </div>
        ))}
      </div>

      {/* Top Header Bar */}
      <header className="w-full max-w-4xl flex items-center justify-between z-10 py-3">
        <div className="flex items-center gap-2 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full shadow-sm border border-pink-200">
          <span className="font-bold text-pink-600 text-sm sm:text-base">From New World ❤️</span>
        </div>
        {hasSaidYes && (
          <button
            onClick={() => setHasSaidYes(false)}
            className="p-2.5 rounded-full bg-white/80 backdrop-blur-md text-pink-600 hover:bg-white shadow-sm border border-pink-200 transition-all active:scale-95 cursor-pointer z-30"
            title="Go back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        )}
      </header>

      {/* Main Content Container */}
      <main className="w-full max-w-2xl flex-1 flex flex-col items-center justify-center text-center z-10 my-auto py-8">
        {!hasSaidYes ? (
          /* INITIAL QUESTION SCREEN with tablet-hero-lift class */
          <div className="w-full flex flex-col items-center gap-6 tablet-hero-lift transition-transform duration-300">
            {/* User picture in round border with no text around */}
            <div className="relative mb-2">
              <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-gradient-to-tr from-pink-400 to-rose-300 shadow-xl flex items-center justify-center p-1 border-4 border-white overflow-hidden">
                <img
                  src="/assets/aistudio/IMG-20261116-WA0033_b009f901.jpg"
                  alt="Profile"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>

            {/* Main Heading */}
            <div className="space-y-3 max-w-xl px-2">
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight">
                Will you keep being my <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-rose-500">best friend?</span>
              </h1>
              <p className="text-base sm:text-xl text-gray-700 font-medium max-w-md mx-auto">
                Just one little question... and I need an honest answer.
              </p>
            </div>

            {/* Action Buttons Container - Glassmorphic and totally rounded */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full mt-6 relative min-h-[140px]">
              {/* YES Button */}
              <button
                onClick={handleYesClick}
                className="w-full sm:w-auto px-10 py-4 rounded-full bg-gradient-to-r from-pink-500/90 to-rose-500/90 backdrop-blur-md text-white text-lg sm:text-xl font-bold shadow-lg shadow-pink-500/30 hover:shadow-xl hover:shadow-pink-500/50 hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 group z-20 cursor-pointer border border-pink-300/40"
              >
                <span>YES</span>
                <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              </button>

              {/* NO Button (Mischievous) */}
              <button
                ref={noButtonRef}
                onMouseEnter={dodgeNoButton}
                onTouchStart={dodgeNoButton}
                onClick={dodgeNoButton}
                style={
                  noButtonPos
                    ? {
                        position: 'fixed',
                        left: `${noButtonPos.x}px`,
                        top: `${noButtonPos.y}px`,
                        transition: 'all 0.18s cubic-bezier(0.34, 1.56, 0.64, 1)',
                        zIndex: 50
                      }
                    : {
                        position: 'relative'
                      }
                }
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/70 backdrop-blur-md text-pink-600 border-2 border-pink-300 text-lg sm:text-xl font-bold shadow-md hover:bg-white/90 active:scale-95 transition-all duration-150 cursor-pointer"
              >
                NO
              </button>

              {/* Speech Bubble when approaching NO */}
              {showSpeechBubble && (
                <div
                  className="absolute z-65 bg-white/90 backdrop-blur-md text-pink-700 font-bold px-4 py-2.5 rounded-2xl shadow-xl border-2 border-pink-200 text-sm sm:text-base animate-pop-in pointer-events-none"
                  style={
                    noButtonPos
                      ? {
                          left: `${Math.max(10, Math.min(noButtonPos.x - 40, window.innerWidth - 220))}px`,
                          top: `${Math.max(10, noButtonPos.y - 65)}px`
                        }
                      : {
                          bottom: '80px'
                        }
                  }
                >
                  {FUNNY_MESSAGES[currentMsgIndex]}
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-r-2 border-b-2 border-pink-200 rotate-45"></div>
                </div>
              )}
            </div>

            {/* Hint subtitle */}
            <p className="text-xs sm:text-sm text-pink-600/80 font-medium italic mt-2">
              (Pro tip: The NO button has commitment issues anyway)
            </p>
          </div>
        ) : (
          /* CELEBRATION & SUCCESS SCREEN */
          <div className="w-full flex flex-col items-center gap-6 animate-pop-in">
            <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-gradient-to-tr from-pink-500 to-rose-400 shadow-2xl flex items-center justify-center p-2 border-4 border-white animate-bounce overflow-hidden">
              <img
                src="/assets/aistudio/IMG-20261116-WA0033_b009f901.jpg"
                alt="Profile Success"
                className="w-full h-full object-cover rounded-full"
              />
            </div>

            <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 sm:p-10 shadow-2xl border-2 border-pink-200 max-w-xl w-full space-y-6 relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-pink-100 rounded-full blur-2xl pointer-events-none"></div>
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-rose-100 rounded-full blur-2xl pointer-events-none"></div>

              <div className="space-y-3 relative z-10">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                  I KNEW YOU'D SAY YES!
                </h2>
                <div className="w-16 h-1 bg-gradient-to-r from-pink-400 to-rose-500 mx-auto rounded-full"></div>
                <p className="text-base sm:text-lg text-gray-700 whitespace-pre-line font-medium leading-relaxed pt-2">
                  {"You're officially stuck with me.\nNo refunds. No cancellations. No escaping.\nBest friends for life!"}
                </p>
              </div>

              {/* Perks Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left pt-2">
                {BESTIE_PERKS.map((perk, i) => (
                  <div key={i} className="flex items-start gap-3 bg-pink-50/70 p-3.5 rounded-2xl border border-pink-100 shadow-sm">
                    <div className="p-2 bg-white rounded-xl shadow-xs">
                      {perk.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm">{perk.title}</h4>
                      <p className="text-xs text-gray-600">{perk.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Hug Button */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={handleHugClick}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white text-base font-bold shadow-lg shadow-pink-500/30 hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>One more hug?</span>
                  <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs">{hugCount}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer removed */}
    </div>
  );
}
