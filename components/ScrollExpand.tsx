"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, type CSSProperties, type ReactNode } from "react";

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);
const smoothstep = (edge0: number, edge1: number, value: number) => {
  const t = clamp((value - edge0) / (edge1 - edge0 || 1e-6), 0, 1);
  return t * t * (3 - 2 * t);
};

type ScrollExpandProps = {
  src: string;
  alt: string;
  title?: string;
  eyebrow?: string;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
};

export default function ScrollExpand({ src, alt, title, eyebrow, children, className = "", style }: ScrollExpandProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);

  const applyProgress = useCallback((progress: number) => {
    const frame = frameRef.current;
    const media = mediaRef.current;
    if (!frame || !media) return;
    const eased = smoothstep(0, 1, progress);
    const width = 72 + 28 * eased;
    const height = 66 + 34 * eased;
    const insetX = Math.max(0, (100 - width) / 2);
    const insetY = Math.max(0, (100 - height) / 2);
    const radius = 34 * (1 - eased);
    frame.style.clipPath = `inset(${insetY}% ${insetX}% round ${radius}px)`;
    media.style.transform = `scale(${1.16 - 0.16 * eased})`;
    if (titleRef.current) {
      const out = smoothstep(0.25, 0.72, progress);
      titleRef.current.style.opacity = `${1 - out}`;
      titleRef.current.style.transform = `translate3d(0, ${-30 * out}px, 0)`;
    }
    if (hintRef.current) hintRef.current.style.opacity = `${1 - smoothstep(0, 0.14, progress)}`;
    if (overlayRef.current) {
      const enter = smoothstep(0.64, 1, progress);
      overlayRef.current.style.opacity = `${enter}`;
      overlayRef.current.style.transform = `translate3d(0, ${24 * (1 - enter)}px, 0)`;
    }
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let frame = 0;
    let current = 0;
    let target = 0;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const update = () => {
      const rect = root.getBoundingClientRect();
      const scrollable = Math.max(root.offsetHeight - window.innerHeight, 1);
      target = clamp(-rect.top / scrollable, 0, 1);
      if (reduceMotion) {
        current = target;
        applyProgress(current);
        return;
      }
      const tick = () => {
        current += (target - current) * 0.12;
        applyProgress(current);
        if (Math.abs(target - current) > 0.001) frame = requestAnimationFrame(tick);
      };
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(tick);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [applyProgress]);

  return (
    <section ref={rootRef} className={`scroll-expand ${className}`.trim()} style={style}>
      <div className="scroll-expand__sticky">
        <div ref={frameRef} className="scroll-expand__frame">
          <div ref={mediaRef} className="scroll-expand__media">
            <Image src={src} alt={alt} fill loading="eager" fetchPriority="high" sizes="100vw" />
          </div>
          <div className="scroll-expand__scrim" />
          <div ref={overlayRef} className="scroll-expand__overlay">
            {children}
          </div>
        </div>
        <div ref={titleRef} className="scroll-expand__title">
          {eyebrow && <span>{eyebrow}</span>}
          <h1>{title}</h1>
        </div>
        <div ref={hintRef} className="scroll-expand__hint">
          <span>Scroll to build</span><i aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
