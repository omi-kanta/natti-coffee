'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  trigger: boolean;
}

// 1/16(土)の営業再開日になったら表示しない
const END_DATE = new Date('2027-01-15T23:59:59+09:00');
const STORAGE_KEY = 'natti_yearend_popup_dismissed';

const mincho = '"Shippori Mincho", serif';

export default function YearEndPopup({ trigger }: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!trigger) return;
    if (new Date() > END_DATE) return;
    if (sessionStorage.getItem(STORAGE_KEY)) return;

    const timer = setTimeout(() => setVisible(true), 400);
    return () => clearTimeout(timer);
  }, [trigger]);

  const close = () => {
    setVisible(false);
    sessionStorage.setItem(STORAGE_KEY, 'true');
  };

  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setVisible(false);
        sessionStorage.setItem(STORAGE_KEY, 'true');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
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
            aria-labelledby="yearend-title"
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
                Season&apos;s Greetings
              </p>
              <h2
                id="yearend-title"
                className="text-[21px] md:text-[30px]"
                style={{
                  fontFamily: mincho,
                  fontWeight: 500,
                  color: '#FAF7F2',
                  letterSpacing: '0.18em',
                  margin: 0,
                }}
              >
                年末のご挨拶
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
                  年末年始休業
                </p>
                <p className="text-[15px] md:text-[20px]" style={{ color: '#3a2e1e', letterSpacing: '0.06em', fontWeight: 600 }}>
                  12/26（土）〜 1/15（金）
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
                <p>
                  今年も残すところあとわずかとなりました。本年も natti coffee をご愛顧いただき、誠にありがとうございました。
                </p>
                <p>
                  6月のオープン以来、皆さまの温かいお言葉や笑顔に支えられ、実り多き日々を過ごすことができました。スタッフ一同、心より御礼申し上げます。
                </p>
                <p>
                  誠に勝手ながら、12月26日(土)〜1月15日(金) の期間はお休みをいただきます。新年は 1月16日(土) より通常営業いたします。来年も皆さまにとって心安らぐひとときをお届けできるよう努めてまいります。
                </p>
                <p>どうぞ良いお年をお迎えくださいませ。</p>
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
