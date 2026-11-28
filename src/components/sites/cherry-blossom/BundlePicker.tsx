"use client";

import { cn } from "@/lib/utils";

import styles from "./site.module.css";
import { BUNDLES, type BundleId, formatPrice } from "./site-data";

type BundlePickerProps = {
  group: string;
  selected: BundleId;
  onSelect: (id: BundleId) => void;
  light?: boolean;
};

export function BundlePicker({ group, selected, onSelect, light }: BundlePickerProps) {
  return (
    <div
      className={cn(styles.bundles, light && styles.onLight)}
      role="radiogroup"
      aria-label="Choose a pack"
    >
      {BUNDLES.map((bundle) => (
        <label key={bundle.id} className={styles.bundle}>
          {bundle.flag ? <span className={styles.flag}>{bundle.flag}</span> : null}
          <input
            type="radio"
            name={group}
            value={bundle.id}
            checked={bundle.id === selected}
            onChange={() => onSelect(bundle.id)}
          />
          <img src={bundle.img} alt="" width={54} height={54} />
          <span>
            <b>{bundle.name}</b>
            <small>{bundle.note}</small>
          </span>
          <span className={styles.amt}>
            {formatPrice(bundle.price)}
            <s>{formatPrice(bundle.was)}</s>
          </span>
        </label>
      ))}
    </div>
  );
}
