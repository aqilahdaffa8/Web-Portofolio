"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import UniqueLoading from "@/components/ui/morph-loading";
import { markPageReady } from "@/lib/page-ready";

const DURATION_MS = 1400;

export function PageLoader() {
  const [visible, setVisible] = useState(true);
  // tetap terkunci sampai animasi tirai selesai
  const [locked, setLocked] = useState(true);
  const lenis = useLenis();

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false); // tirai mulai naik
      markPageReady(); // beri sinyal ke Hero
    }, DURATION_MS);
    return () => clearTimeout(t);
  }, []);

  // kunci scroll selama loader tampil
  useEffect(() => {
    if (!locked) return;
    const html = document.documentElement;
    html.style.overflow = "hidden";
    window.scrollTo(0, 0);
    lenis?.stop();
    return () => {
      html.style.overflow = "";
      lenis?.start();
    };
  }, [locked, lenis]);

  return (
    <AnimatePresence onExitComplete={() => setLocked(false)}>
      {visible && (
        <motion.div
          key="page-loader"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink"
          role="status"
          aria-label="Memuat"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1 bg-accent" />
          <UniqueLoading variant="morph" size="lg" squareClassName="bg-accent" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
