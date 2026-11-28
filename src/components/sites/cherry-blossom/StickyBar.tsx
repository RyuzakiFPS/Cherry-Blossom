"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

import styles from "./site.module.css";
import { formatPrice, type Bundle } from "./site-data";

type StickyBarProps = {
  bundle: Bundle;
};

export function StickyBar({ bundle }: StickyBarProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("header");
    const order = document.getElementById("order");
    if (!hero || !order) return;

    let heroOut = false;
    let orderIn = false;
    const update = () => setShow(heroOut && !orderIn);

    const heroObserver = new IntersectionObserver(([entry]) => {
      heroOut = !entry.isIntersecting;
      update();
    });
    const orderObserver = new IntersectionObserver(
      ([entry]) => {
        orderIn = entry.isIntersecting;
        update();
      },
      { threshold: 0.15 },
    );

    heroObserver.observe(hero);
    orderObserver.observe(order);

    return () => {
      heroObserver.disconnect();
      orderObserver.disconnect();
    };
  }, []);

  return (
    <div className={cn(styles.sticky, show && styles.show)}>
      <div className={styles.p}>
        <strong>{formatPrice(bundle.price)}</strong>
        <small>Cash on delivery</small>
      </div>
      <a className={styles.btn} href="#order">
        Order now
      </a>
    </div>
  );
}
