import { CashIcon, ReturnIcon, ShieldIcon, TruckIcon } from "./icons";
import styles from "./site.module.css";
import {
  averageRating,
  BOX_ITEMS,
  FAQS,
  MODES,
  REELS,
  REVIEWS,
  ROOMS,
  STEPS,
  starString,
} from "./site-data";

export function Promises() {
  return (
    <div className={styles.strip}>
      <div className={styles.wrap}>
        <ul>
          <li>
            <TruckIcon />
            <div>
              Free shipping
              <span>To every city in Pakistan</span>
            </div>
          </li>
          <li>
            <CashIcon />
            <div>
              Cash on delivery
              <span>Pay the rider at your door</span>
            </div>
          </li>
          <li>
            <ShieldIcon />
            <div>
              1-year warranty
              <span>Faulty units replaced</span>
            </div>
          </li>
          <li>
            <ReturnIcon />
            <div>
              30-day returns
              <span>Simple and hassle-free</span>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}

export function BoxContents() {
  return (
    <section className={`${styles.section} ${styles.box}`}>
      <div className={styles.wrap}>
        <div className={styles.grid}>
          <div>
            <h2>What comes in the box</h2>
            <p className={styles.lede}>
              Everything you need to set it up is included. The blossoms are packed
              separately to keep them safe in transit.
            </p>
            <ul>
              {BOX_ITEMS.map((item) => (
                <li key={item.label}>
                  <b>{item.label}</b>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Rooms() {
  return (
    <section className={styles.section}>
      <div className={styles.wrap}>
        <h2>Ideas for your space</h2>
        <p className={styles.lede}>
          Above the bed, along a corner or across the lounge wall. The branch is
          flexible, so the layout is up to you.
        </p>
        <div className={styles.roomsGrid}>
          {ROOMS.map((image) => (
            <img
              key={image.src}
              src={image.src}
              alt={image.alt}
              loading="lazy"
              width={800}
              height={800}
            />
          ))}
        </div>
        <div className={styles.reels}>
          {REELS.map((image) => (
            <img
              key={image.src}
              src={image.src}
              alt={image.alt}
              loading="lazy"
              width={450}
              height={800}
            />
          ))}
        </div>
        <p className={styles.cap}>Styling ideas.</p>
      </div>
    </section>
  );
}

export function RemoteControl() {
  return (
    <section className={`${styles.section} ${styles.remote}`}>
      <div className={`${styles.wrap} ${styles.grid}`}>
        <img
          src="/sites/cherry-blossom/images/image-13.jpg"
          alt="Remote control with 8 light modes, timer and brightness buttons"
          loading="lazy"
          width={660}
          height={660}
        />
        <div>
          <h2>Control it all from the remote</h2>
          <p className={styles.lede}>
            Switch effects, adjust the brightness or set the timer, all from wherever
            you are sitting.
          </p>
          <div className={styles.modes}>
            {MODES.map((mode, index) => (
              <div key={mode}>
                <b>{index + 1}</b>
                {mode}
              </div>
            ))}
          </div>
          <p className={styles.timerNote}>
            Press the timer once and the light runs for 6 hours, then rests for 18,
            repeating daily. The LEDs barely warm up, so it is safe to use as a night
            light.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Setup() {
  return (
    <section className={styles.section}>
      <div className={styles.wrap}>
        <h2>Set up in three easy steps</h2>
        <p className={styles.lede}>
          Nothing to drill or hammer, which makes it ideal for rented homes and hostel
          rooms.
        </p>
        <ol className={styles.steps}>
          {STEPS.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Reviews() {
  const stars = starString(Math.round(averageRating));

  return (
    <section className={`${styles.section} ${styles.reviews}`}>
      <div className={styles.wrap}>
        <div className={styles.revHead}>
          <span className={styles.big}>{averageRating.toFixed(1)}</span>
          <div>
            <i>{stars}</i>
            <div>
              From {REVIEWS.length} customer review{REVIEWS.length > 1 ? "s" : ""}
            </div>
          </div>
        </div>
        <div className={styles.revGrid}>
          {REVIEWS.map((review) => (
            <div className={styles.rev} key={`${review.name}-${review.city}`}>
              <i>{starString(review.stars)}</i>
              <p>{review.text}</p>
              <span>
                {review.name}, {review.city}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className={styles.section}>
      <div className={`${styles.wrap} ${styles.faq}`}>
        <h2>Frequently asked questions</h2>
        {FAQS.map((faq) => (
          <details key={faq.q}>
            <summary>{faq.q}</summary>
            <p>{faq.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className={`${styles.section} ${styles.final}`}>
      <div className={styles.wrap}>
        <h2>Give your room a soft new glow.</h2>
        <a className={styles.btn} href="#order">
          Order now, cash on delivery
        </a>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.wrap}>
        <div className={styles.cols}>
          <div className={styles.copy}>
            © 2026 Gadget Bazar. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
