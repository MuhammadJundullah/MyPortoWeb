"use client";

import React, { useRef, useEffect, useState } from "react";
import styles from "./CardMotion.module.css";

const observers = new Map<number, IntersectionObserver>();
const callbacks = new WeakMap<Element, () => void>();

function observe(element: Element, threshold: number, reveal: () => void) {
  let observer = observers.get(threshold);
  if (!observer) {
    observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) callbacks.get(entry.target)?.();
      }
    }, { threshold });
    observers.set(threshold, observer);
  }
  function stop() {
    observer?.unobserve(element);
    callbacks.delete(element);
  }
  callbacks.set(element, () => {
    stop();
    reveal();
  });
  observer.observe(element);
  return stop;
}

export default function CustomAnimatedContent({ children }: { children: React.ReactNode }) {
  const domRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    if (!domRef.current) return;
    return observe(domRef.current, 0.1, () => setVisible(true));
  }, []);

  return (
    <div ref={domRef} className={styles.item} data-visible={visible}>
      {children}
    </div>
  );
}
