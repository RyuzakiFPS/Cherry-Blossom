"use client";

import { useRef, useState } from "react";

import { cn } from "@/lib/utils";

import { BundlePicker } from "./BundlePicker";
import { SuccessIcon } from "./icons";
import styles from "./site.module.css";
import {
  CITIES,
  formatPrice,
  PRODUCT,
  type Bundle,
  type BundleId,
} from "./site-data";

type OrderSectionProps = {
  bundle: Bundle;
  selected: BundleId;
  onSelect: (id: BundleId) => void;
};

type Fields = "name" | "phone" | "city" | "address";

const rules: Record<Fields, (value: string) => boolean> = {
  name: (value) => value.trim().length >= 3,
  phone: (value) => /^03\d{9}$/.test(value),
  city: (value) => value.trim().length >= 3,
  address: (value) => value.trim().length >= 10,
};

const emptyFields: Record<Fields, string> = {
  name: "",
  phone: "",
  city: "",
  address: "",
};

export function OrderSection({ bundle, selected, onSelect }: OrderSectionProps) {
  const [values, setValues] = useState<Record<Fields, string>>(emptyFields);
  const [errors, setErrors] = useState<Record<Fields, boolean>>({
    name: false,
    phone: false,
    city: false,
    address: false,
  });
  const [sending, setSending] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const update = (field: Fields, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => (current[field] ? { ...current, [field]: false } : current));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    let firstInvalid: Fields | null = null;
    const nextErrors = { ...errors };

    (Object.keys(rules) as Fields[]).forEach((field) => {
      const valid = rules[field](values[field]);
      nextErrors[field] = !valid;
      if (!valid && !firstInvalid) firstInvalid = field;
    });

    setErrors(nextErrors);
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setSending(true);

    const now = new Date();
    const pad = (part: number) => String(part).padStart(2, "0");
    const newOrderId =
      "CB" +
      String(now.getFullYear()).slice(2) +
      pad(now.getMonth() + 1) +
      pad(now.getDate()) +
      "-" +
      Math.floor(1000 + Math.random() * 9000);

    const endpoint = process.env.NEXT_PUBLIC_ORDER_ENDPOINT;

    try {
      if (endpoint) {
        const body = new URLSearchParams({
          name: values.name.trim(),
          number: values.phone,
          message: values.address.trim(),
          city: values.city.trim(),
          product: `${PRODUCT} - ${bundle.name} ${bundle.price} Google`,
          price: String(bundle.price),
          orderId: newOrderId,
        });
        await fetch(endpoint, { method: "POST", mode: "no-cors", body });
      } else {
        // No order endpoint configured: confirm locally so the form stays usable.
        await new Promise((resolve) => setTimeout(resolve, 450));
      }

      setOrderId(newOrderId);
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    } catch {
      window.alert(
        "We could not send your order. Please check your connection and try once more.",
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="order" className={cn(styles.section, styles.order)}>
      <div className={styles.wrap}>
        <h2>Place your order</h2>
        <p className={`${styles.lede} ${styles.orderIntro}`}>
          Enter your details below. Our team will call or WhatsApp you to confirm, and
          you pay only when the parcel is delivered.
        </p>

        <div className={styles.orderGrid}>
          <aside className={styles.sum} aria-live="polite">
            <img src={bundle.img} alt="" width={400} height={300} />
            <h3>
              {PRODUCT} – {bundle.name}
            </h3>
            <p>{bundle.desc}</p>
            <div className={styles.rows}>
              <div>
                <span>Price</span>
                <span>{formatPrice(bundle.price)}</span>
              </div>
              <div>
                <span>Delivery</span>
                <span>Free</span>
              </div>
              <div className={styles.total}>
                <span>Pay on delivery</span>
                <span>{formatPrice(bundle.price)}</span>
              </div>
            </div>
          </aside>

          <form
            ref={formRef}
            className={cn(styles.form, styles.onLight)}
            onSubmit={handleSubmit}
            noValidate
          >
            {orderId ? (
              <div className={styles.thanks} role="status">
                <SuccessIcon />
                <h3>Thank you, order received!</h3>
                <div className={styles.oid}>Order ID: {orderId}</div>
                <p className={styles.lede}>
                  Expect a call or WhatsApp message from us soon to confirm. Your parcel
                  should arrive in 2–4 working days.
                </p>
              </div>
            ) : (
              <div>
                <h3>Where should we deliver?</h3>
                <p className={styles.hint}>
                  Double-check your phone number and address so the rider can find you.
                </p>

                <div className={styles.field}>
                  <span className={styles.groupLabel}>Pick a pack</span>
                  <BundlePicker
                    group="form-pack"
                    selected={selected}
                    onSelect={onSelect}
                    light
                  />
                </div>

                <div className={styles.two}>
                  <div className={cn(styles.field, errors.name && styles.bad)}>
                    <label htmlFor="name">Full name</label>
                    <input
                      id="name"
                      name="name"
                      autoComplete="name"
                      placeholder="e.g. Ali Khan"
                      value={values.name}
                      aria-invalid={errors.name || undefined}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      onChange={(event) => update("name", event.target.value)}
                    />
                    <div className={styles.err} id="name-error">
                      Your name is required.
                    </div>
                  </div>
                  <div className={cn(styles.field, errors.phone && styles.bad)}>
                    <label htmlFor="phone">Mobile number</label>
                    <input
                      id="phone"
                      name="phone"
                      inputMode="numeric"
                      autoComplete="tel"
                      placeholder="03XXXXXXXXX"
                      maxLength={11}
                      value={values.phone}
                      aria-invalid={errors.phone || undefined}
                      aria-describedby={errors.phone ? "phone-error" : undefined}
                      onChange={(event) =>
                        update("phone", event.target.value.replace(/\D/g, "").slice(0, 11))
                      }
                    />
                    <div className={styles.err} id="phone-error">
                      Use an 11-digit number that starts with 03.
                    </div>
                  </div>
                </div>

                <div className={cn(styles.field, errors.city && styles.bad)}>
                  <label htmlFor="city">City</label>
                  <input
                    id="city"
                    name="city"
                    list="cities"
                    autoComplete="address-level2"
                    placeholder="e.g. Karachi"
                    value={values.city}
                    aria-invalid={errors.city || undefined}
                    aria-describedby={errors.city ? "city-error" : undefined}
                    onChange={(event) => update("city", event.target.value)}
                  />
                  <datalist id="cities">
                    {CITIES.map((city) => (
                      <option key={city} value={city} />
                    ))}
                  </datalist>
                  <div className={styles.err} id="city-error">
                    Your city is required.
                  </div>
                </div>

                <div className={cn(styles.field, errors.address && styles.bad)}>
                  <label htmlFor="address">Full address</label>
                  <textarea
                    id="address"
                    name="address"
                    rows={3}
                    autoComplete="street-address"
                    placeholder="House number, street, area, landmark"
                    value={values.address}
                    aria-invalid={errors.address || undefined}
                    aria-describedby={errors.address ? "address-error" : undefined}
                    onChange={(event) => update("address", event.target.value)}
                  />
                  <div className={styles.err} id="address-error">
                    Please add your complete address.
                  </div>
                </div>

                <button className={styles.btn} type="submit" disabled={sending}>
                  {sending ? "Sending… " : "Place order "}
                  <small>{formatPrice(bundle.price)}</small>
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
