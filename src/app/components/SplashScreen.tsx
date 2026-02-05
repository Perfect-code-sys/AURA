import { useEffect, useState } from 'react';
import { Logo } from './Logo';
import { ShoppingBag, Sparkles, ShoppingCart, Heart } from 'lucide-react';

interface SplashScreenProps {
  onFinish: () => void;
}

export function SplashScreen({ onFinish }: SplashScreenProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState(1);

  useEffect(() => {
    const timer = setTimeout(() => setPhase(2), 500);
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onFinish, 800);
          return 100;
        }
        return prev + 1.5;
      });
    }, 20);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-[100] bg-[#0f172a] flex items-center justify-center overflow-hidden">
      {/* Background Animated Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[50%] h-[50%] bg-pink-600/20 rounded-full blur-[120px] animate-pulse delay-700" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.1)_0%,transparent_70%)]" />
      </div>

      <div className="relative z-10 text-center space-y-12">
        {/* Floating Icons */}
        <div className="absolute inset-0 -top-24 pointer-events-none">
          <div className="absolute top-0 left-1/4 animate-bounce delay-100 opacity-20">
            <ShoppingBag className="w-8 h-8 text-purple-400 rotate-12" />
          </div>
          <div className="absolute top-10 right-1/4 animate-bounce delay-500 opacity-20">
            <ShoppingCart className="w-10 h-10 text-pink-400 -rotate-12" />
          </div>
          <div className="absolute -bottom-10 left-1/3 animate-pulse opacity-20">
            <Heart className="w-6 h-6 text-red-400" />
          </div>
          <div className="absolute top-1/2 right-10 animate-spin-slow opacity-20">
            <Sparkles className="w-12 h-12 text-yellow-400" />
          </div>
        </div>

        {/* Logo and Brand */}
        <div className={`transition-all duration-1000 transform ${phase === 2 ? 'scale-110 opacity-100' : 'scale-90 opacity-0'}`}>
          <div className="relative inline-block">
            <div className="absolute -inset-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-xl opacity-50 animate-pulse" />
            <Logo className="relative scale-[2] filter drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]" />
          </div>

          <div className="mt-12 space-y-3">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent tracking-tight">
              AURA
            </h1>
            <p className="text-purple-300/80 text-lg tracking-[0.3em] uppercase font-light">
              Elevate Your Style
            </p>
          </div>
        </div>

        {/* Navigation/Progress */}
        <div className="w-72 mx-auto space-y-4">
          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden backdrop-blur-sm border border-white/10">
            <div
              className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 bg-[length:200%_100%] animate-gradient transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between items-center text-[10px] uppercase tracking-widest text-white/40 font-medium">
            <span>Loading Experience</span>
            <span className="text-white/60 font-bold">{Math.round(progress)}%</span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          animation: gradient 3s ease infinite;
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </div>
  );
}
