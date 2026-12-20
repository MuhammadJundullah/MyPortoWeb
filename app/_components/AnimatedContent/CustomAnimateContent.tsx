"use client";

import React, { useRef, useEffect, useState } from "react";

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

interface CustomAnimatedContentProps {
  children: React.ReactNode;
  distance?: number;
  direction?: "vertical" | "horizontal";
  initialOpacity?: number;
  animateOpacity?: boolean;
  threshold?: number;
  delay?: number;
}

const CustomAnimatedContent: React.FC<CustomAnimatedContentProps> = ({
  children,
  distance = 150, 
  direction = "vertical",
  initialOpacity = 0,
  animateOpacity = false,
  threshold = 1,
  delay = 0, 
}) => {
  const domRef = useRef<HTMLDivElement>(null);
  const [isVisible, setVisible] = useState(false);

  useEffect(() => {
    if (domRef.current) return observe(domRef.current, threshold, () => setVisible(true));
  }, [threshold]);

  const animationStyles: React.CSSProperties = {
    transition: `opacity 0.4s ease-out ${delay}s, transform 0.4s ease-out ${delay}s`,
    opacity: isVisible && animateOpacity ? 1 : initialOpacity,
    transform: "none",
  };

  if (!isVisible) {
    if (direction === "vertical") {
      animationStyles.transform = `translateY(${distance}px)`;
    } else if (direction === "horizontal") {
      animationStyles.transform = `translateX(${distance}px)`;
    }
  }

  return (
    <div ref={domRef} style={animationStyles}>
      {children}
    </div>
  );
};

export default CustomAnimatedContent;
