"use client";

import { motion } from "framer-motion";
import { useLoading } from "./LoadingContext";
import { useMenu } from "./MenuContext";
import { useModal } from "./ModalContext";

export default function ChristmasCakeBanner() {
  const { loaderShowing } = useLoading();
  const { menuOpen } = useMenu();
  const { isModalOpen } = useModal();

  if (loaderShowing || menuOpen || isModalOpen) return null;

  const now = new Date();
  const end = new Date("2026-12-16T23:59:59");
  if (now > end) return null;

  return (
    <motion.a
      href="https://docs.google.com/forms/d/e/1FAIpQLSdKya-1gezR-WoosXgft-n6oz6iKWw1djjsN1bcPGfZPhMIlQ/viewform?usp=sharing&ouid=100258239287721595726"
      target="_blank"
      rel="noopener noreferrer"
      animate={{ y: [0, -6, 0] }}
      transition={{
        duration: 2.8,
        ease: "easeInOut",
        repeat: Infinity,
        repeatType: "reverse",
      }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      style={{
        position: "fixed",
        bottom: "120px",
        right: "20px",
        zIndex: 9999,
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "2px",
        padding: "22px 18px",
        background: "linear-gradient(145deg, #1D3D1D, #2C5F2C)",
        color: "#FAF7F2",
        border: "none",
        borderRadius: "45% 55% 40% 60% / 55% 40% 60% 45%",
        boxShadow: "0 8px 28px rgba(29,61,29,0.35)",
        fontFamily: "'Shippori Mincho', serif",
        textDecoration: "none",
        whiteSpace: "nowrap",
        cursor: "pointer",
        WebkitTapHighlightColor: "transparent",
      }}
    >
      <span style={{ fontSize: "20px", lineHeight: 1 }}>🎂</span>
      <span
        style={{
          fontSize: "11px",
          letterSpacing: "0.1em",
          fontWeight: 500,
          lineHeight: 1.5,
          textAlign: "center",
        }}
      >
        クリスマス
        <br />
        ケーキ予約
      </span>
    </motion.a>
  );
}
