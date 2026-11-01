'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  trigger: boolean;
}

const snowflakes = ['❄', '❅', '❆'];

function Snowflake({ style }: { style: React.CSSProperties }) {
  return (
    <span aria-hidden="true" style={{ position: 'absolute', ...style, pointerEvents: 'none', userSelect: 'none' }}>
      {snowflakes[Math.floor(Math.random() * snowflakes.length)]}
    </span>
  );
}

export default function ChristmasCakePopup({ trigger }: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!trigger) return;

    const now = new Date();
    const end = new Date('2026-12-16T23:59:59');
    if (now > end) return;

    const dismissed = sessionStorage.getItem('natti_xmas_popup_dismissed');
    if (dismissed) return;

    const timer = setTimeout(() => setVisible(true), 400);
    return () => clearTimeout(timer);
  }, [trigger]);

  const close = () => {
    setVisible(false);
    sessionStorage.setItem('natti_xmas_popup_dismissed', 'true');
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center p-5"
          style={{ backgroundColor: 'rgba(10, 30, 10, 0.6)', zIndex: 9000, backdropFilter: 'blur(2px)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={close}
        >
          <motion.div
            className="relative w-full"
            style={{
              maxWidth: '360px',
              borderRadius: '20px',
              backgroundColor: '#FAF7F2',
              boxShadow: '0 24px 64px rgba(0,0,0,0.3)',
              overflow: 'hidden',
            }}
            initial={{ opacity: 0, y: 32, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >

            {/* ── ヘッダー ───────────────────── */}
            <div
              style={{
                background: 'linear-gradient(145deg, #1D3D1D 0%, #2C5F2C 100%)',
                padding: '32px 28px 26px',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* 雪の結晶 装飾 */}
              <Snowflake style={{ top: '10px', left: '18px', fontSize: '13px', color: 'rgba(255,255,255,0.25)' }} />
              <Snowflake style={{ top: '22px', left: '48px', fontSize: '9px', color: 'rgba(255,255,255,0.18)' }} />
              <Snowflake style={{ top: '8px', right: '46px', fontSize: '11px', color: 'rgba(255,255,255,0.22)' }} />
              <Snowflake style={{ top: '28px', right: '20px', fontSize: '8px', color: 'rgba(255,255,255,0.15)' }} />
              <Snowflake style={{ bottom: '12px', left: '30px', fontSize: '8px', color: 'rgba(255,255,255,0.15)' }} />
              <Snowflake style={{ bottom: '8px', right: '36px', fontSize: '10px', color: 'rgba(255,255,255,0.2)' }} />

              {/* 閉じるボタン */}
              <button
                onClick={close}
                aria-label="閉じる"
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  background: 'rgba(255,255,255,0.12)',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#A8D0A8',
                  fontSize: '13px',
                  lineHeight: 1,
                  padding: '6px 7px',
                  borderRadius: '50%',
                }}
              >
                ✕
              </button>

              <p
                style={{
                  fontFamily: 'Josefin Sans, sans-serif',
                  fontSize: '10px',
                  letterSpacing: '0.3em',
                  color: '#8FBE8F',
                  textTransform: 'uppercase',
                  marginBottom: '10px',
                }}
              >
                Christmas 2026
              </p>

              {/* ケーキアイコン */}
              <div style={{ fontSize: '36px', marginBottom: '10px', lineHeight: 1 }}>🎂</div>

              <h2
                style={{
                  fontFamily: '"Shippori Mincho", serif',
                  fontSize: '21px',
                  fontWeight: 500,
                  color: '#FAF7F2',
                  letterSpacing: '0.14em',
                  lineHeight: 1.75,
                  margin: 0,
                }}
              >
                クリスマスケーキ
                <br />
                <span style={{ fontSize: '15px', color: '#B8D8B8', letterSpacing: '0.2em' }}>
                  ご予約受付中
                </span>
              </h2>
            </div>

            {/* ── ボディ ────────────────────── */}
            <div style={{ padding: '22px 24px 26px' }}>

              {/* 早割ボックス */}
              <div
                style={{
                  background: 'linear-gradient(135deg, #FFF8EE 0%, #FFF0D8 100%)',
                  border: '2px solid #E8B870',
                  borderRadius: '14px',
                  padding: '16px 18px 14px',
                  marginBottom: '16px',
                  textAlign: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* リボン風バッジ */}
                <div
                  style={{
                    position: 'absolute',
                    top: '-1px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    backgroundColor: '#E8B870',
                    color: '#7A4500',
                    fontSize: '9px',
                    fontFamily: '"Shippori Mincho", serif',
                    letterSpacing: '0.15em',
                    padding: '3px 14px',
                    borderRadius: '0 0 8px 8px',
                  }}
                >
                  早割キャンペーン
                </div>

                <p
                  style={{
                    fontFamily: '"Shippori Mincho", serif',
                    fontSize: '12px',
                    color: '#8A5A20',
                    letterSpacing: '0.1em',
                    marginTop: '14px',
                    marginBottom: '8px',
                  }}
                >
                  11月中のご予約で
                </p>
                <p
                  style={{
                    fontFamily: '"Shippori Mincho", serif',
                    fontSize: '32px',
                    fontWeight: 700,
                    color: '#C07020',
                    letterSpacing: '0.02em',
                    lineHeight: 1,
                    marginBottom: '8px',
                  }}
                >
                  10<span style={{ fontSize: '20px' }}>% OFF</span>
                </p>
                <p
                  style={{
                    fontFamily: '"Shippori Mincho", serif',
                    fontSize: '11px',
                    color: '#9A6A30',
                    letterSpacing: '0.08em',
                  }}
                >
                  11/1（土）〜 11/30（日）
                </p>
              </div>

              {/* 予約受付期間 */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  backgroundColor: '#F0F5EF',
                  borderRadius: '10px',
                  padding: '12px 16px',
                  marginBottom: '18px',
                }}
              >
                <span style={{ fontSize: '18px' }}>📅</span>
                <div>
                  <p
                    style={{
                      fontFamily: '"Shippori Mincho", serif',
                      fontSize: '11px',
                      color: '#4A7A4A',
                      letterSpacing: '0.1em',
                      marginBottom: '3px',
                    }}
                  >
                    ご予約受付期間
                  </p>
                  <p
                    style={{
                      fontFamily: '"Shippori Mincho", serif',
                      fontSize: '14px',
                      color: '#1D3D1D',
                      letterSpacing: '0.06em',
                      fontWeight: 500,
                    }}
                  >
                    11/1（土）〜 12/16（火）
                  </p>
                </div>
              </div>

              {/* 予約ボタン */}
              <motion.a
                href="https://docs.google.com/forms/d/e/1FAIpQLSdKya-1gezR-WoosXgft-n6oz6iKWw1djjsN1bcPGfZPhMIlQ/viewform?usp=sharing&ouid=100258239287721595726"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  display: 'block',
                  background: 'linear-gradient(135deg, #1D3D1D 0%, #2C5F2C 100%)',
                  color: '#FAF7F2',
                  textAlign: 'center',
                  padding: '15px',
                  borderRadius: '12px',
                  fontFamily: '"Shippori Mincho", serif',
                  fontSize: '15px',
                  letterSpacing: '0.18em',
                  textDecoration: 'none',
                  marginBottom: '10px',
                }}
              >
                🎄 予約フォームへ進む
              </motion.a>

              {/* 詳細ボタン */}
              <motion.a
                href="#christmas-cake"
                onClick={close}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  display: 'block',
                  background: 'none',
                  border: '1px solid #2C5F2C',
                  color: '#2C5F2C',
                  textAlign: 'center',
                  padding: '13px',
                  borderRadius: '12px',
                  fontFamily: '"Shippori Mincho", serif',
                  fontSize: '14px',
                  letterSpacing: '0.18em',
                  textDecoration: 'none',
                  marginBottom: '14px',
                }}
              >
                ケーキの詳細を見る
              </motion.a>

              {/* 閉じる */}
              <button
                onClick={close}
                style={{
                  display: 'block',
                  width: '100%',
                  textAlign: 'center',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: '"Noto Sans JP", sans-serif',
                  fontSize: '11px',
                  color: '#B0A090',
                  letterSpacing: '0.12em',
                  padding: '4px 0',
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
