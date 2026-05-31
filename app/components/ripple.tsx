"use client";

import jquery from "jquery";
import type { ReactNode } from "react";
import { useEffect, useRef } from "react";

type RippleBackgroundProps = {
  children: ReactNode;
  className?: string;
};

export default function Ripple({
  children,
  className = "",
}: RippleBackgroundProps) {
  const surfaceRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let destroyed = false;
    let $surface: any = null;

    const initializeRipple = async () => {
      try {
        await import("jquery.ripples");

        if (destroyed || !surfaceRef.current) {
          return;
        }

        const $ = jquery as any;
        $surface = $(surfaceRef.current);

        $surface.ripples({
          resolution: 450,
          dropRadius: 18,
          perturbance: 0.02,
          interactive: true,
        });
      } catch {
        // Do nothing
      }
    };

    void initializeRipple();

    return () => {
      destroyed = true;

      if (!$surface) {
        return;
      }

      try {
        $surface.ripples("destroy");
      } catch {
        // Ignore cleanup failures; the element is about to unmount.
      }
    };
  }, []);

  return (
    <section
      ref={surfaceRef}
      className={`relative isolate overflow-hidden bg-cover bg-center bg-no-repeat ${className}`}
      style={{ backgroundImage: "url('/images/temp.jpg')" }}
    >
      {children}
    </section>
  );
}