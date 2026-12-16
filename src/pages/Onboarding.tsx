import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import ReactGA from 'react-ga4';
import onboardingCh from '../assets/onboarding_ch.webp';
import { supabase } from '../lib/supabase';

interface OnboardingProps {
  onStart: () => void;
  onGuide: () => void;
  onAdmin: () => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onStart, onGuide, onAdmin }) => {
  const [clickCount, setClickCount] = useState(0);
  const [percentage, setPercentage] = useState<string>("11.0");

  useEffect(() => {
    const fetchPercentage = async () => {
      try {
        const { data, error } = await supabase
          .from('onboarding')
          .select('percentage')
          .single();
        
        if (data && !error) {
          setPercentage(data.percentage);
        }
      } catch (err) {
        console.error('Error fetching onboarding percentage:', err);
      }
    };
    fetchPercentage();
  }, []);

  const handleStart = () => {
    if (import.meta.env.PROD) {
      ReactGA.event({
        category: 'User',
        action: 'onboarding_start_click',
        label: '계산하러가기'
      });
    }
    onStart();
  };

  const handleGuide = () => {
    if (import.meta.env.PROD) {
      ReactGA.event({
        category: 'User',
        action: 'onboarding_guide_click',
        label: '군적금 알아보기'
      });
    }
    onGuide();
  };

  const handleAdminTrigger = () => {
    const nextCount = clickCount + 1;
    if (nextCount >= 5) {
      onAdmin();
      setClickCount(0);
    } else {
      setClickCount(nextCount);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#A5D7D9] flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="w-full max-w-[480px] min-h-screen flex flex-col items-center justify-between relative bg-[#A5D7D9] sm:shadow-[0_0_100px_rgba(0,0,0,0.1)]">
        <div className="flex-1 w-full flex flex-col items-center justify-center relative px-8 pt-6 sm:scale-90 transition-transform">
          {/* Character Image */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="relative z-10 w-full"
          >
            <div className="absolute inset-0 bg-white/20 rounded-full blur-[80px] scale-125" />
            <img 
              src={onboardingCh} 
              alt="Military Savings Pig" 
              className="relative z-10 w-full h-auto drop-shadow-[0_25px_25px_rgba(0,0,0,0.12)]"
            />
          </motion.div>
        </div>

        {/* Bottom UI Section */}
        <motion.div 
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.5, type: "spring", damping: 20 }}
          className="w-full bg-white rounded-t-[2rem] sm:rounded-[2.5rem] sm:mb-10 px-6 pt-8 pb-2 shadow-[0_-15px_30px_rgba(0,0,0,0.05)] sm:shadow-[0_20px_50px_rgba(0,0,0,0.1)] flex flex-col items-center z-30"
        >
          <div className="w-full text-center">
            <h1 className="text-xl font-black text-slate-700 leading-tight mb-1 tracking-tighter">
              전역할 때 받는 <span className="text-[#2D6A6D]">진짜 목돈</span><br />
              <span className="text-2xl font-black text-slate-900">장병내일준비적금</span>
            </h1>
            <p className="text-slate-400 font-bold mb-4 text-sm">
              이자부터 지원금까지<br />똑똑이가 한눈에 보여줄게요
            </p>

            <div className="grid grid-cols-3 gap-2 mb-4 bg-slate-50/50 p-2 rounded-2xl border border-slate-100">
              {[
                { label: `최고 ${percentage}%`, sub: "은행 금리" },
                { label: "세금 0원", sub: "비과세" },
                { label: "원금만큼 더", sub: "정부 지원" },
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center">
                  <span className="text-[12px] font-black text-slate-800">{item.label}</span>
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">{item.sub}</span>
                </div>
              ))}
            </div>
            
            <button 
              onClick={handleStart}
              className="group w-full py-4 bg-[#2D6A6D] text-white rounded-xl font-black text-base flex items-center justify-center gap-2 shadow-lg hover:bg-[#1f4a4c] transition-all active:scale-[0.98]"
            >
              얼마 받는지 확인하기
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>

            <button 
              type="button"
              onClick={handleGuide}
              className="mt-5 mx-auto flex items-center justify-center gap-1 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <span className="text-[11px] font-bold border-b border-slate-300">적금이 궁금하다면?</span>
              <ChevronRight size={12} strokeWidth={3} />
            </button>

            <p 
              onClick={handleAdminTrigger}
              className="mt-2 text-[10px] font-bold text-slate-200 uppercase tracking-widest cursor-default select-none pb-2"
            >
              © 2026 군적금 똑똑이
            </p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Onboarding;
