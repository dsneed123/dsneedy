"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode, type ComponentPropsWithoutRef } from "react";

/** Sets data-inview="true" once the element scrolls into view, so CSS can start animations. */
export function useInViewOnce<T extends Element>(rootMargin = "0px 0px -10% 0px") {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [inView, rootMargin]);
  return [ref, inView] as const;
}

type InViewProps<T extends ElementType> = {
  as?: T;
  children: ReactNode;
  rootMargin?: string;
} & Omit<ComponentPropsWithoutRef<T>, "children">;

export function InView<T extends ElementType = "div">({ as, children, rootMargin, ...rest }: InViewProps<T>) {
  const [ref, inView] = useInViewOnce<HTMLElement>(rootMargin);
  const Tag = (as ?? "div") as ElementType;
  return (
    <Tag ref={ref} data-inview={inView ? "true" : "false"} {...rest}>
      {children}
    </Tag>
  );
}

/** Renders children only once near the viewport: used to lazy-load heavy scenes behind a static poster. */
export function WhenVisible({ children, fallback, className }: { children: ReactNode; fallback: ReactNode; className?: string }) {
  const [ref, inView] = useInViewOnce<HTMLDivElement>("300px 0px 300px 0px");
  return (
    <div ref={ref} className={className}>
      {inView ? children : fallback}
    </div>
  );
}
