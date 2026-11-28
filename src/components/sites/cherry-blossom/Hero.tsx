"use client";

import { BundlePicker } from "./BundlePicker";
import { Gallery } from "./Gallery";
import { CheckIcon, MiniReturnIcon, MiniShieldIcon, MiniTruckIcon } from "./icons";
import styles from "./site.module.css";
import {
  formatPrice,
  type Bundle,
  type BundleId,
  TICKS,
} from "./site-data";

type HeroProps = {
  bundle: Bundle;
  selected: BundleId;
  onSelect: (id: BundleId) => void;
};

export function Hero({ bundle, selected, onSelect }: HeroProps) {
  const discount = Math.round((1 - bundle.price / bundle.was) * 100);

  return (
    <header className={styles.hero}>
      <div className={styles.wrap}>
        <div className={styles.brand}>
          <b>Gadget Bazar</b>
          <a href="#order">Order now</a>
        </div>
        <div className={styles.heroGrid}>
          <Gallery />

          <div className={styles.info}>
            <h1>Bring a blossoming tree to your wall.</h1>
            <div className={styles.stars}>LED wall décor · remote included</div>
            <p className={styles.sub}>
              A 1.6 m flexible branch carrying 72 soft pink lights. Bend it into any
              shape, fix it to the wall and switch it on from across the room for a
              gentle, cosy glow.
            </p>
            <div className={styles.price}>
              <strong>{formatPrice(bundle.price)}</strong>
              <s>{formatPrice(bundle.was)}</s>
              <em>{discount}% off</em>
            </div>

            <ul className={styles.ticks}>
              {TICKS.map((tick) => (
                <li key={tick}>
                  <CheckIcon />
                  {tick}
                </li>
              ))}
            </ul>

            <BundlePicker group="hero-pack" selected={selected} onSelect={onSelect} />

            <a className={`${styles.btn} ${styles.heroCta}`} href="#order">
              Order now, pay when it arrives <small>(COD)</small>
            </a>
            <div className={styles.miniTrust}>
              <span>
                <MiniTruckIcon /> Arrives in 2–4 working days
              </span>
              <span>
                <MiniReturnIcon /> 30-day returns
              </span>
              <span>
                <MiniShieldIcon /> 1-year warranty
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
