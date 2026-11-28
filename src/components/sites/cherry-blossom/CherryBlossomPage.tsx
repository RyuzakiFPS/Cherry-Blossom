"use client";

import { useState } from "react";

import { Hero } from "./Hero";
import { OrderSection } from "./OrderSection";
import {
  BoxContents,
  Faq,
  FinalCta,
  Promises,
  RemoteControl,
  Reviews,
  Rooms,
  Setup,
  SiteFooter,
} from "./Sections";
import { StickyBar } from "./StickyBar";
import styles from "./site.module.css";
import { BUNDLES, type BundleId } from "./site-data";

export function CherryBlossomPage() {
  const [selected, setSelected] = useState<BundleId>("single");
  const bundle = BUNDLES.find((item) => item.id === selected) ?? BUNDLES[0];

  return (
    <div className={styles.site}>
      <div className={styles.bar}>
        Free shipping to every city in Pakistan <span>· Cash on delivery</span>
      </div>

      <Hero bundle={bundle} selected={selected} onSelect={setSelected} />

      <Promises />

      <OrderSection bundle={bundle} selected={selected} onSelect={setSelected} />

      <BoxContents />
      <Rooms />
      <RemoteControl />
      <Setup />
      <Reviews />
      <Faq />
      <FinalCta />
      <SiteFooter />

      <StickyBar bundle={bundle} />
    </div>
  );
}
