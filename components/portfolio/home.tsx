"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/contexts/language-context";
import { cvUrl, work } from "@/lib/portfolio";
import { notes } from "@/lib/record-notes";
import { LabRouteLink } from "./lab-route-transition";
import { SectionLink } from "./section-link";
import { Glasses, Vinyl } from "./vinyl";
import styles from "./home.module.css";

const timeZone = "Asia/Jakarta";
const clock = new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit" });
const calendar = new Intl.DateTimeFormat("en-GB", { timeZone, year: "numeric", month: "numeric" });

function CoverCopy({ reverse }: { reverse: boolean }) {
  const { lang } = useLanguage();
  const en = lang === "en";
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const update = () => setNow(new Date());
    const start = requestAnimationFrame(update);
    const timer = setInterval(update, 10000);
    return () => {
      cancelAnimationFrame(start);
      clearInterval(timer);
    };
  }, []);
  // MII start date is November 2021. Count each year once, including overlapping projects.
  const [month, year] = now ? calendar.format(now).split("/").map(Number) : [11, 2026];
  const years = year - 2021 - Number(month < 11);
  return (
    <div className={styles.copy}>
      <div className={styles.loc}>
        JAKARTA, ID &nbsp; / &nbsp;<time>{now ? clock.format(now) : "--:--"} WIB</time>
      </div>
      <h1 aria-label={reverse ? "Off duty" : "Fathul Bilad"}>
        <span>{reverse ? "Off" : "Fathul"}</span>
        <span>
          {reverse ? "Duty" : "Bilad"}
          <i />
        </span>
      </h1>
      <div className={styles.job}>
        {reverse
          ? en
            ? "Fathul Bilad, after hours"
            : "Fathul Bilad, selepas kerja"
          : "Full stack software engineer"}
      </div>
      {reverse ? (
        <>
          <p className={styles.bio}>
            {en
              ? "A game got me into its soundtrack. The soundtrack got me into an album. Anyway, that’s the short version of why my website looks like this."
              : "Dari main game, saya jadi suka soundtrack-nya. Dari soundtrack, saya nyasar ke satu album. Singkat cerita, begitulah kenapa website saya jadi begini."}
          </p>
          <div className={styles.actions}>
            <LabRouteLink href="/lab">{en ? "Into the Playground" : "Ke Playground"} ↗</LabRouteLink>
            <a href="#tracks">{en ? "The list" : "Daftar"} ↓</a>
          </div>
        </>
      ) : (
        <>
          <p className={styles.bio}>
            {en ? `I’ve spent ${years}+ years building software at MII. At\u00a0` : `Sudah ${years}+ tahun saya bikin aplikasi di MII. Di\u00a0`}
            <SectionLink href="/projects/bank-indonesia">Bank Indonesia</SectionLink>
            {en
              ? ", I build tools for participants and admins in the Payment ID program. I also built the CI/CD pipelines for all three apps across six codebases."
              : ", saya mengembangkan aplikasi untuk peserta dan admin di proyek Payment ID. Saya juga membangun pipeline CI/CD untuk tiga aplikasi dengan enam basis kode."}
          </p>
          <div className={styles.actions}>
            <a href="#tracks">{en ? "Selected work" : "Proyek pilihan"} ↓</a>
            <a href="https://github.com/fathulbilad">GitHub ↗</a>
          </div>
        </>
      )}
    </div>
  );
}

function TrackRow({ index, title, description }: { index: number; title: string; description: string }) {
  return (
    <>
      <span className={styles.num}>{String(index + 1).padStart(2, "0")}</span>
      <span className={styles.title}>{title}</span>
      <span className={styles.desc}>{description}</span>
    </>
  );
}

function Work() {
  const { lang } = useLanguage();
  const en = lang === "en";
  return (
    <>
      <div className={styles.indexTitle}>
        <h2>{en ? "Selected work" : "Proyek pilihan"}</h2>
        <span>
          {work.length} {en ? "clients through MII" : "klien melalui MII"} &nbsp;/&nbsp; 2021–
          {en ? "present" : "sekarang"}
        </span>
      </div>
      {work.map(({ slug, period }, i) => {
        const { title } = notes[slug];
        const [description, ...story] = notes[slug][lang];
        return (
          <details key={slug}>
            <summary>
              <TrackRow index={i} title={title} description={description} />
            </summary>
            <div className={styles.note}>
              <p>
                <b>
                  {en
                    ? period
                    : period
                        .replace("Present", "Sekarang")
                        .replace("Aug", "Agu")
                        .replace("Dec", "Des")
                        .replace("Oct", "Okt")}
                </b>
              </p>
              {story.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <SectionLink href={`/projects/${slug}`}>{en ? "Project details" : "Detail proyek"} ↗</SectionLink>
            </div>
          </details>
        );
      })}
      <div className={styles.links}>
        <SectionLink href="/experience">{en ? "Experience" : "Pengalaman"} ↗</SectionLink>
        <SectionLink href="/side-projects">{en ? "The Cardio Series" : "Seri Cardio"} ↗</SectionLink>
        <SectionLink href="/education">{en ? "Education" : "Pendidikan"} ↗</SectionLink>
        <SectionLink href="/certificates">{en ? "Certificates" : "Sertifikasi"} ↗</SectionLink>
        <SectionLink href="/about">{en ? "About me" : "Tentang saya"} ↗</SectionLink>
        <SectionLink href="/skills">{en ? "Tools I use" : "Keahlian"} ↗</SectionLink>
        <SectionLink href="/contact">{en ? "Contact" : "Kontak"} ↗</SectionLink>
      </div>
    </>
  );
}

function OffDuty() {
  const { lang } = useLanguage();
  const en = lang === "en";
  const items = [
    [en ? "Records" : "Musik", en ? "Geese, Tinashe and the rest" : "Geese, Tinashe, dan lainnya", "/lab#music"],
    ["Games", en ? "One more run. Probably." : "Sekali lagi. Mungkin.", "/lab#games"],
    ["Cardio", en ? "What I practice between projects" : "Latihan di sela proyek", "/side-projects/cardio-series"],
    ["Odds & ends", en ? "The tab I forgot to close" : "Tab yang lupa saya tutup", "/lab#odds"],
  ];
  return (
    <>
      <div className={styles.indexTitle}>
        <h2>{en ? "Off the clock" : "Selepas kerja"}</h2>
        <span>{en ? "From the Playground" : "Dari Playground"}</span>
      </div>
      {items.map(([title, description, href], index) => {
        const row = <TrackRow index={index} title={title} description={description} />;
        return href.startsWith("/lab#") ? (
          <a key={href} className={styles.out} href={href}>
            {row}
          </a>
        ) : (
          <SectionLink key={href} href={href} className={styles.out}>
            {row}
          </SectionLink>
        );
      })}
    </>
  );
}

export function PortfolioHome({ fontClass }: { fontClass: string }) {
  const { lang, toggleLang } = useLanguage();
  const en = lang === "en";
  const [reverse, setReverse] = useState(false);
  const record = useRef<HTMLButtonElement>(null);
  const flipLabel = (en ? "Flip record to side " : "Balik ke sisi ") + (reverse ? "A" : "B");
  function flip() {
    const disc = record.current?.querySelector("svg");
    if (!disc?.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReverse((value) => !value);
      return;
    }
    if (disc.getAnimations().some((animation) => animation.id === "flip")) return;

    // Swap the label at peak tilt. Going all the way to 90° hides the disc edge-on.
    const flat = { transform: "rotateY(0deg) scale(1)" };
    const tilted = { transform: `rotateY(${reverse ? -30 : 30}deg) scale(.94)` };
    const turn = disc.animate([flat, tilted], { id: "flip", duration: 200, easing: "ease-in-out" });
    turn.onfinish = () => {
      setReverse((value) => !value);
      disc.animate([tilted, flat], { id: "flip", duration: 320, easing: "cubic-bezier(.17,.86,.24,1)" });
    };
  }

  return (
    <div className={`portfolio-home ${fontClass} ${styles.sleeve} ${reverse ? styles.reverse : ""}`}>
      <header>
        <button className={styles.by} onClick={flip} aria-label={flipLabel}>
          <Glasses />
          <span>{reverse ? "Off" : "On"} Duty.</span>
        </button>
        <nav aria-label={en ? "Main navigation" : "Navigasi utama"}>
          <a href="#tracks">{reverse ? (en ? "Play" : "Main") : en ? "Work" : "Karya"}</a>
          <a className={styles.mail} href="mailto:fathulbilad@gmail.com">
            Email
          </a>
          <button
            className={styles.language}
            onClick={toggleLang}
            aria-label={en ? "Switch to Indonesian" : "Ganti ke bahasa Inggris"}
          >
            {en ? "ID" : "EN"}
          </button>
          <LabRouteLink href="/lab">Playground ↗</LabRouteLink>
          <a className={styles.cv} href={cvUrl} target="_blank" rel="noopener noreferrer">
            CV ↗
          </a>
        </nav>
      </header>
      <main id="main-content">
        <section className={styles.hero}>
          <CoverCopy reverse={reverse} />
          <div className={styles.recordSpace}>
            <button
              className={styles.record}
              ref={record}
              onClick={flip}
              aria-label={flipLabel}
              aria-pressed={reverse}
            >
              <Vinyl reverse={reverse} />
            </button>
            <button className={styles.pin} onClick={flip}>
              <svg
                viewBox="0 0 100 85"
                fill="none"
                aria-hidden="true"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              >
                <path d="M8 79Q-3 32 78 24M56 8Q75 21 85 24L64 42" />
              </svg>
              {reverse ? (en ? "flip back" : "kembali") : en ? "flip me!" : "balik!"}
            </button>
          </div>
        </section>
        <section className={styles.catalog} id="tracks">
          <div className={styles.inner}>{reverse ? <OffDuty /> : <Work />}</div>
        </section>
      </main>
      <footer>
        <a href="mailto:fathulbilad@gmail.com">fathulbilad@gmail.com ↗</a>
        <button
          className={styles.flip}
          onClick={() => {
            window.scrollTo(0, 0);
            record.current?.focus({ preventScroll: true });
            flip();
          }}
        >
          {en ? "Side" : "Sisi"} {reverse ? "A" : "B"} ↗
        </button>
      </footer>
    </div>
  );
}
