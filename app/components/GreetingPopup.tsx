'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  trigger: boolean;
}

type Greeting = {
  id: string;
  start: Date;
  end: Date;
  eyebrow: string;
  title: string;
  closureLabel: string;
  closureDates: string;
  paragraphs: string[];
};

// 日付(日本時間)で表示する挨拶を切り替える。start 以上 end 未満の期間に表示する
// 年末 → 1/1 0:00 ちょうどで新年に切り替わり、1/16(土)の営業再開日以降はどちらも表示しない
const GREETINGS: Greeting[] = [
  {
    id: 'yearend_2026',
    start: new Date('2026-12-01T00:00:00+09:00'),
    end: new Date('2027-01-01T00:00:00+09:00'),
    eyebrow: "Season's Greetings",
    title: '年末のご挨拶',
    closureLabel: '年末年始休業',
    closureDates: '12/26（土）〜 1/15（金）',
    paragraphs: [
      '今年も残すところあとわずかとなりました。本年も natti coffee をご愛顧いただき、誠にありがとうございました。',
      '6月のオープン以来、皆さまの温かいお言葉や笑顔に支えられ、実り多き日々を過ごすことができました。スタッフ一同、心より御礼申し上げます。',
      '誠に勝手ながら、12月26日(土)〜1月15日(金) の期間はお休みをいただきます。新年は 1月16日(土) より通常営業いたします。来年も皆さまにとって心安らぐひとときをお届けできるよう努めてまいります。',
      'どうぞ良いお年をお迎えくださいませ。',
    ],
  },
  {
    id: 'newyear_2027',
    start: new Date('2027-01-01T00:00:00+09:00'),
    end: new Date('2027-01-16T00:00:00+09:00'),
    eyebrow: 'Happy New Year 2027',
    title: '新年のご挨拶',
    closureLabel: '年始休業',
    closureDates: '〜 1/15（金）',
    paragraphs: [
      '明けましておめでとうございます。旧年中は、6月のオープン以来たくさんの温かいご愛顧を賜り、誠にありがとうございました。',
      '本年も、皆さまの心と体がほっと整うコーヒーとお食事をお届けできるよう、スタッフ一同努めてまいります。',
      '誠に勝手ながら、1月15日(金) までお休みをいただいております。新年は 1月16日(土) より通常通り営業いたします。',
      '本年も変わらぬご愛顧のほど、よろしくお願い申し上げます。',
    ],
  },
];

const storageKey = (id: string) => `natti_greeting_${id}_dismissed`;

const mincho = '"Shippori Mincho", serif';

export default function GreetingPopup({ trigger }: Props) {
  const [greeting, setGreeting] = useState<Greeting | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!trigger) return;
    const now = new Date();
    const current = GREETINGS.find((g) => now >= g.start && now < g.end);
    if (!current) return;
    if (sessionStorage.getItem(storageKey(current.id))) return;

    const timer = setTimeout(() => {
      setGreeting(current);
      setVisible(true);
    }, 400);
    return () => clearTimeout(timer);
  }, [trigger]);

  const close = () => {
    setVisible(false);
    if (greeting) sessionStorage.setItem(storageKey(greeting.id), 'true');
  };

  useEffect(() => {
    if (!visible || !greeting) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setVisible(false);
        sessionStorage.setItem(storageKey(greeting.id), 'true');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [visible, greeting]);

  return (
    <AnimatePresence>
      {visible && greeting && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center p-5"
          style={{ backgroundColor: 'rgba(40, 30, 20, 0.55)', zIndex: 9000, backdropFilter: 'blur(2px)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={close}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="greeting-title"
            className="relative w-full max-w-[380px] md:max-w-[560px]"
            style={{
              maxHeight: 'calc(100vh - 40px)',
              overflowY: 'auto',
              borderRadius: '20px',
              backgroundColor: '#FAF7F2',
              boxShadow: '0 24px 64px rgba(0,0,0,0.3)',
            }}
            initial={{ opacity: 0, y: 32, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* ── ヘッダー ───────────────────── */}
            <div
              className="px-7 pt-[30px] pb-6 md:px-12 md:pt-11 md:pb-9"
              style={{
                background: 'linear-gradient(145deg, #3a2e1e 0%, #5a4630 100%)',
                textAlign: 'center',
                position: 'relative',
              }}
            >
              <button
                onClick={close}
                aria-label="閉じる"
                className="text-[13px] px-[7px] py-[6px] md:text-[16px] md:px-[10px] md:py-2"
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  background: 'rgba(255,255,255,0.12)',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#E8D9C0',
                  lineHeight: 1,
                  borderRadius: '50%',
                }}
              >
                ✕
              </button>

              <p
                className="text-[10px] mb-[10px] md:text-[12px] md:mb-3"
                style={{
                  fontFamily: 'Josefin Sans, sans-serif',
                  letterSpacing: '0.3em',
                  color: '#C9B48F',
                  textTransform: 'uppercase',
                }}
              >
                {greeting.eyebrow}
              </p>
              <h2
                id="greeting-title"
                className="text-[21px] md:text-[30px]"
                style={{
                  fontFamily: mincho,
                  fontWeight: 500,
                  color: '#FAF7F2',
                  letterSpacing: '0.18em',
                  margin: 0,
                }}
              >
                {greeting.title}
              </h2>
            </div>

            {/* ── ボディ ────────────────────── */}
            <div className="px-6 pt-[22px] pb-6 md:px-12 md:pt-9 md:pb-10">
              {/* 休業期間 */}
              <div
                className="px-4 py-[14px] mb-5 md:px-6 md:py-5 md:mb-7"
                style={{
                  backgroundColor: '#F1E9DC',
                  borderRadius: '10px',
                  textAlign: 'center',
                  fontFamily: mincho,
                }}
              >
                <p className="text-[11px] md:text-[13px] mb-1" style={{ color: '#7a6a56', letterSpacing: '0.1em' }}>
                  {greeting.closureLabel}
                </p>
                <p className="text-[15px] md:text-[20px]" style={{ color: '#3a2e1e', letterSpacing: '0.06em', fontWeight: 600 }}>
                  {greeting.closureDates}
                </p>
                <p className="text-[12px] md:text-[14px] mt-[6px] md:mt-2" style={{ color: '#3a2e1e', letterSpacing: '0.06em' }}>
                  1/16（土）より通常営業いたします
                </p>
              </div>

              {/* 本文 */}
              <div
                className="text-[13px] md:text-[15px] [&>p:not(:last-child)]:mb-3 md:[&>p:not(:last-child)]:mb-4"
                style={{
                  fontFamily: mincho,
                  lineHeight: 2,
                  color: '#3a2e1e',
                  letterSpacing: '0.04em',
                }}
              >
                {greeting.paragraphs.map((text, i) => (
                  <p key={i}>{text}</p>
                ))}
              </div>

              <button
                onClick={close}
                className="mt-[22px] p-[13px] text-[14px] md:mt-8 md:p-4 md:text-[15px]"
                style={{
                  display: 'block',
                  width: '100%',
                  borderRadius: '12px',
                  border: '1px solid #5a4630',
                  background: 'none',
                  cursor: 'pointer',
                  color: '#3a2e1e',
                  fontFamily: mincho,
                  letterSpacing: '0.18em',
                }}
              >
                閉じる
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
