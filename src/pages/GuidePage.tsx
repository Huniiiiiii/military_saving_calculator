import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Coins,
  Percent,
  ShieldCheck,
  Users,
  Calendar,
  Wallet,
  FileCheck,
  Smartphone,
  Sparkles,
  Lightbulb,
  HelpCircle,
} from 'lucide-react';
import ReactGA from 'react-ga4';

interface GuidePageProps {
  onBack: () => void;
  onStartCalculator: () => void;
}

const BENEFITS = [
  {
    icon: Coins,
    accentBg: 'bg-[#2D6A6D]/10',
    accentText: 'text-[#2D6A6D]',
    badge: '원금 100% 지원',
    title: '내가 넣은 만큼, 나라가 한 번 더 넣어줘요',
    description:
      '만기까지 모은 원금과 똑같은 금액을 정부가 추가로 지급해요. 원금이 1,000만 원이면 1,000만 원을 더 받을 수 있어요.',
  },
  {
    icon: Percent,
    accentBg: 'bg-blue-50',
    accentText: 'text-blue-600',
    badge: '높은 은행 이자',
    title: '일반 적금보다 금리가 훨씬 높아요',
    description:
      '기본 금리 자체가 높은 편이고, 급여 이체나 주택청약 같은 조건을 채우면 우대금리까지 더 받을 수 있어요.',
  },
  {
    icon: ShieldCheck,
    accentBg: 'bg-emerald-50',
    accentText: 'text-emerald-600',
    badge: '이자 세금 0원',
    title: '이자에 붙는 세금을 한 푼도 안 떼요',
    description:
      '보통 적금은 이자의 15.4%를 세금으로 내지만, 장병내일준비적금은 이자 전액을 그대로 받을 수 있어요.',
  },
];

const RULES = [
  {
    icon: Users,
    label: '가입할 수 있는 사람',
    value: '현역병 · 상근예비역 · 사회복무요원 등',
    sub: '의무경찰·해양경찰·의무소방원·대체복무요원도 포함돼요.',
  },
  {
    icon: Calendar,
    label: '남은 복무 기간',
    value: '전역까지 1개월 이상 남았을 때',
    sub: '남은 기간이 1개월 미만이면 새로 가입하기 어려워요.',
  },
  {
    icon: Wallet,
    label: '한 달에 넣을 수 있는 금액',
    value: '최대 55만 원 (은행 1곳당 30만 원)',
    sub: '한도를 꽉 채우려면 보통 은행 2곳에 나눠서 가입해요.',
  },
];

const STEPS = [
  {
    step: '1단계',
    icon: FileCheck,
    title: '가입자격 확인서 받기',
    description:
      '입대 후 나라사랑포털 앱이나 소속 부대 행정반에서 발급받을 수 있어요. 훈련소에서 은행 직원이 방문해 도와주기도 해요.',
  },
  {
    step: '2단계',
    icon: Smartphone,
    title: '은행 2곳에 나눠 가입하기',
    description:
      '확인서를 준비했다면 은행 앱으로 비대면 가입하거나, 휴가·외출 때 은행에 들러 가입할 수 있어요.',
  },
  {
    step: '3단계',
    icon: Sparkles,
    title: '전역 후 만기 해지하고 받기',
    description:
      '전역증이나 병적증명서를 내고 해지하면 원금과 이자를 먼저 받고, 나라 지원금은 이후 등록한 계좌로 입금돼요.',
  },
];

const TIPS = [
  {
    title: '전역날까지 유지하는 게 유리해요',
    description:
      '중간에 해지하면 나라 지원금과 비과세 혜택을 받기 어려워요. 매달 넣는 금액이 부담될 때는 해지 대신 월 납입액을 줄여 유지해 보세요.',
  },
  {
    title: '가입하는 날의 금리가 만기까지 유지돼요',
    description:
      '은행마다 기본 금리와 우대금리 조건이 달라요. 내가 챙기기 쉬운 우대 조건이 있는 은행을 먼저 비교해 보는 걸 추천해요.',
  },
];

const FAQS = [
  {
    id: 'faq-1',
    question: '입대하기 전에 미리 가입할 수 있나요?',
    answer:
      '입대 전에는 가입할 수 없어요. 입대한 뒤에 신분이 확인되어야 가입자격 확인서를 발급받고 적금을 열 수 있어요.',
  },
  {
    id: 'faq-2',
    question: '은행은 꼭 2곳에 가입해야 하나요?',
    answer:
      '꼭 2곳일 필요는 없어요. 다만 은행 1곳당 한 달에 최대 30만 원까지만 넣을 수 있어서, 월 55만 원 한도를 다 채우고 싶을 때 2곳에 나눠 가입해요.',
  },
  {
    id: 'faq-3',
    question: '나라 지원금은 해지하는 날 바로 들어오나요?',
    answer:
      '원금과 은행 이자는 해지할 때 바로 받지만, 나라 지원금은 국군재정관리단 확인을 거쳐 해지한 달 다음 달이나 분기 말에 따로 입금돼요.',
  },
];

const GuidePage: React.FC<GuidePageProps> = ({ onBack, onStartCalculator }) => {
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);

  const handleStartCalculator = () => {
    if (import.meta.env.PROD) {
      ReactGA.event({
        category: 'Guide',
        action: 'guide_start_calculator_click',
        label: '내 예상 수령액 계산해보기',
      });
    }
    onStartCalculator();
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen bg-[#F8FAFF] flex flex-col items-center"
    >
      <div className="w-full max-w-[480px] min-h-screen flex flex-col relative bg-[#F8FAFF] sm:shadow-[0_0_80px_rgba(0,0,0,0.03)]">
        {/* Header */}
        <header className="sticky top-0 shrink-0 h-16 px-4 flex items-center justify-between bg-[#F8FAFF]/95 backdrop-blur-sm z-40 border-b border-slate-100">
          <button
            onClick={onBack}
            aria-label="이전 화면으로"
            className="p-2 -ml-1 text-slate-900 hover:bg-slate-100 rounded-xl transition-colors"
          >
            <ChevronLeft size={26} strokeWidth={2.5} />
          </button>
          <h1 className="text-[16px] font-extrabold text-slate-900">장병내일준비적금 안내</h1>
          <div className="w-10" />
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 px-5 pt-7 pb-32 space-y-10">
          {/* Hero Section */}
          <section>
            <span className="inline-block px-3 py-1 rounded-full bg-[#2D6A6D]/10 text-[#2D6A6D] text-[12px] font-extrabold mb-3">
              1분 요약
            </span>
            <h2 className="text-[26px] font-black text-slate-900 leading-[1.3] tracking-tight break-keep">
              복무하는 동안 모은 돈,<br />
              <span className="text-[#2D6A6D]">전역할 때 두 배로</span> 돌려받아요
            </h2>
            <p className="mt-3 text-[14px] text-slate-500 font-semibold leading-relaxed break-keep">
              처음이라 헷갈리는 군적금, 꼭 알아야 할 핵심만 쉽게 정리했어요.
            </p>

            {/* Concrete Visual Example Card */}
            <div className="mt-6 bg-slate-900 rounded-[2rem] p-6 text-white shadow-lg shadow-slate-200">
              <p className="text-[12px] font-bold text-slate-400">
                육군 18개월 · 매달 55만 원씩 넣으면
              </p>
              <p className="mt-1 text-[28px] font-black tracking-tight">
                약 2,000만 원대 목돈
              </p>

              <div className="mt-5 pt-4 border-t border-white/10 space-y-2.5 text-[13px]">
                <div className="flex items-center justify-between">
                  <span className="text-slate-300 font-semibold">내가 모은 원금</span>
                  <span className="font-extrabold">990만 원</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-300 font-semibold">나라 지원금 (100%)</span>
                  <span className="font-extrabold text-[#7ED4D7]">+ 990만 원</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-300 font-semibold">은행 이자 (세금 0원)</span>
                  <span className="font-extrabold text-[#7ED4D7]">+ 은행별 추가</span>
                </div>
              </div>
              <p className="mt-4 text-[11px] text-slate-400 font-medium leading-relaxed break-keep">
                가입 시기와 선택한 은행 금리에 따라 최종 수령액은 달라질 수 있어요.
              </p>
            </div>
          </section>

          {/* 3 Core Benefits */}
          <section className="space-y-3.5">
            <h3 className="text-[19px] font-black text-slate-900 px-1 tracking-tight">
              왜 다들 꼭 가입할까요?
            </h3>
            <div className="space-y-3">
              {BENEFITS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.badge}
                    className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm flex items-start gap-4"
                  >
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${item.accentBg} ${item.accentText}`}
                    >
                      <Icon size={22} />
                    </div>
                    <div className="min-w-0">
                      <span
                        className={`inline-block text-[11px] font-extrabold mb-1 ${item.accentText}`}
                      >
                        {item.badge}
                      </span>
                      <h4 className="text-[15px] font-black text-slate-900 leading-snug break-keep">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-[13px] text-slate-500 font-medium leading-relaxed break-keep">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Eligibility & Limits */}
          <section className="space-y-3.5">
            <h3 className="text-[19px] font-black text-slate-900 px-1 tracking-tight">
              가입 조건과 한도
            </h3>
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm divide-y divide-slate-100">
              {RULES.map((rule) => {
                const Icon = rule.icon;
                return (
                  <div key={rule.label} className="p-5 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-2xl bg-slate-50 text-slate-700 flex items-center justify-center shrink-0">
                      <Icon size={20} />
                    </div>
                    <div>
                      <p className="text-[12px] font-bold text-slate-400">{rule.label}</p>
                      <p className="mt-0.5 text-[15px] font-black text-slate-900 break-keep">
                        {rule.value}
                      </p>
                      <p className="mt-1 text-[12px] text-slate-500 font-medium leading-relaxed break-keep">
                        {rule.sub}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 3-Step Process */}
          <section className="space-y-3.5">
            <h3 className="text-[19px] font-black text-slate-900 px-1 tracking-tight">
              이렇게 가입하고 받아요
            </h3>
            <div className="space-y-3">
              {STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm flex items-start gap-4"
                  >
                    <div className="w-11 h-11 rounded-2xl bg-[#2D6A6D]/10 text-[#2D6A6D] flex items-center justify-center shrink-0">
                      <Icon size={21} />
                    </div>
                    <div>
                      <span className="text-[11px] font-extrabold text-[#2D6A6D]">
                        {item.step}
                      </span>
                      <h4 className="text-[15px] font-black text-slate-900 mt-0.5 break-keep">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-[13px] text-slate-500 font-medium leading-relaxed break-keep">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Helpful Tips */}
          <section className="space-y-3.5">
            <h3 className="text-[19px] font-black text-slate-900 px-1 tracking-tight flex items-center gap-2">
              <Lightbulb size={20} className="text-amber-500" />
              가입 전에 알아두면 좋아요
            </h3>
            <div className="bg-amber-50/70 border border-amber-100 rounded-3xl p-5 space-y-4">
              {TIPS.map((tip) => (
                <div key={tip.title}>
                  <h4 className="text-[14px] font-black text-slate-900 break-keep">
                    {tip.title}
                  </h4>
                  <p className="mt-1 text-[13px] text-slate-600 font-medium leading-relaxed break-keep">
                    {tip.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* FAQ Accordion */}
          <section className="space-y-3">
            <h3 className="text-[19px] font-black text-slate-900 px-1 tracking-tight flex items-center gap-2">
              <HelpCircle size={20} className="text-slate-700" />
              자주 묻는 질문
            </h3>
            <div className="space-y-2.5">
              {FAQS.map((faq) => {
                const isExpanded = expandedFaq === faq.id;
                return (
                  <button
                    key={faq.id}
                    type="button"
                    onClick={() => setExpandedFaq(isExpanded ? null : faq.id)}
                    className={`w-full text-left bg-white rounded-3xl border p-5 transition-all ${
                      isExpanded
                        ? 'border-[#2D6A6D]/40 shadow-md'
                        : 'border-slate-100 shadow-sm hover:border-slate-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="text-[14px] font-black text-slate-900 leading-snug break-keep">
                        {faq.question}
                      </span>
                      <span
                        className={`mt-0.5 p-1 rounded-full shrink-0 transition-transform ${
                          isExpanded
                            ? 'bg-[#2D6A6D] text-white rotate-180'
                            : 'bg-slate-50 text-slate-400'
                        }`}
                      >
                        <ChevronDown size={16} />
                      </span>
                    </div>
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <p className="mt-3.5 pt-3.5 border-t border-slate-100 text-[13px] text-slate-500 font-medium leading-relaxed break-keep">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>
          </section>
        </main>

        {/* Sticky Bottom CTA */}
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] p-4 pb-6 bg-[#F8FAFF]/95 backdrop-blur-sm z-30 border-t border-slate-100">
          <button
            onClick={handleStartCalculator}
            className="group w-full py-4 bg-[#2D6A6D] text-white rounded-2xl font-black text-[15px] flex items-center justify-center gap-1.5 shadow-lg hover:bg-[#1f4a4c] transition-all active:scale-[0.98]"
          >
            내 예상 수령액 계산해보기
            <ChevronRight
              size={20}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default GuidePage;
