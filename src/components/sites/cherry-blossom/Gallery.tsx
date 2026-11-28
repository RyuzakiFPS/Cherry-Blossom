"use client";

import { useRef, useState } from "react";

import styles from "./site.module.css";
import { GALLERY } from "./site-data";

export function Gallery() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const syncActive = () => {
    const stage = stageRef.current;
    if (!stage) return;
    const index = Math.round(stage.scrollLeft / stage.clientWidth);
    setActive(Math.min(GALLERY.length - 1, Math.max(0, index)));
  };

  const showSlide = (index: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    stage.scrollTo({ left: stage.clientWidth * index, behavior: "smooth" });
  };

  return (
    <div className={styles.gallery}>
      <div className={styles.saveTag}>Save 52%</div>
      <div
        ref={stageRef}
        className={styles.stage}
        tabIndex={0}
        aria-label="Product photos, swipe to browse"
        onScroll={syncActive}
      >
        {GALLERY.map((image, index) => (
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            loading={index === 0 ? "eager" : "lazy"}
            width={1000}
            height={1000}
          />
        ))}
      </div>
      <div className={styles.thumbs}>
        {GALLERY.map((image, index) => (
          <button
            key={image.src}
            type="button"
            aria-label={`Show photo ${index + 1}`}
            aria-current={index === active ? "true" : "false"}
            onClick={() => showSlide(index)}
          >
            <img src={image.src} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
}
