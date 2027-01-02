import Image from "next/image";
import { useRef, type CSSProperties, type RefObject } from "react";
import { games, labProjects, labSections, lifeEntries, musicRecords, oddVoices, type LabSection } from "@/lib/lab";
import styles from "./mobile-room.module.css";

const collections = { life: lifeEntries, games, music: musicRecords, projects: labProjects, odds: oddVoices };
const labels = ["#ff729b", "#ffea74", "#00d5db", "#fbbbd3"];
const digits = (n: number) => String(n).padStart(2, "0");

type Props = {
  section: LabSection;
  headingRef: RefObject<HTMLHeadingElement | null>;
  page: number;
  onPage: (page: number) => void;
  onExplore: () => void;
};

function Page({ section, page, onPage, onExplore }: Omit<Props, "headingRef">) {
  switch (section) {
    case "life": {
      const entry = lifeEntries[page];
      return <>
        <p className={styles.kicker}>{entry.label}</p>
        <div className={styles.photo}>
          <Image src="/lab/life.webp" alt="Afternoon light falling across a quiet wall." width={900} height={600} sizes="(max-width: 500px) 83vw, 415px" loading="eager" draggable={false} />
        </div>
        <h2>{entry.title}</h2>
        <p className={styles.note}>{entry.body}</p>
      </>;
    }
    case "games": {
      const game = games[page];
      return <>
        <p className={styles.kicker}>{game.tag}</p>
        <div className={styles.game}>
          <Image src={game.image} alt={game.imageAlt} fill sizes="(max-width: 500px) 100vw, 500px" loading="eager" draggable={false} />
          <a href={game.source} target="_blank" rel="noopener noreferrer">{game.credit} ↗</a>
        </div>
        <div className={styles.gameTitle}><h2>{game.title}</h2><span>{game.genre}</span></div>
        <p className={styles.note}>{game.story}</p>
        <div className={styles.shelf}>
          {games.map((item, i) => <button key={item.title} aria-label={item.title} aria-pressed={page === i} onClick={() => onPage(i)}>
            <Image src={item.image} alt="" width={96} height={64} draggable={false} />
          </button>)}
        </div>
      </>;
    }
    case "music": {
      const record = musicRecords[page];
      return <>
        <p className={styles.kicker}>On repeat, forever.</p>
        <div className={styles.disc} aria-hidden="true" style={{ "--label": labels[page % labels.length], "--turn": page % 2 ? "10deg" : "-13deg" } as CSSProperties}>
          <div><small>{record.year}</small>off duty.<i /><small>33⅓ RPM</small></div>
        </div>
        <h2 className={styles.record}>{record.title}</h2>
        <p>{record.artist}</p>
        <a className={styles.listen} href={record.url} target="_blank" rel="noopener noreferrer">Open in Spotify ↗</a>
      </>;
    }
    case "projects": {
      const project = labProjects[page];
      return <>
        <p className={styles.kicker}>Things I make, just because.</p>
        <article className={styles.file}>
          <p className={styles.kicker}>File {digits(page + 1)} / {project.status}</p>
          <div className={styles.stamp}>LAB / {digits(page + 1)}</div>
          <h2>{project.title}</h2>
          <p className={styles.note}>{project.description}</p>
        </article>
        <a className={styles.folder} href={project.href} onClick={project.href === "#odds" ? event => {
          event.preventDefault();
          onExplore();
        } : undefined}>OFF DUTY.<span>{project.action} ↗</span></a>
      </>;
    }
    case "odds": {
      const voice = oddVoices[page];
      return <>
        <p className={styles.kicker}>group chat in my head</p>
        <div className={styles.voices}>
          {oddVoices.map((item, i) => <button key={item.id} aria-label={item.name} aria-pressed={page === i} onClick={() => onPage(i)}>{item.initial}</button>)}
        </div>
        <h2>{voice.name}</h2>
        <div className={styles.thread}>
          {voice.messages.map((message, i) => <p key={i} data-from={message.from}>
            <span className="sr-only">{message.from === "me" ? "Me" : voice.name}: </span>{message.text}
          </p>)}
        </div>
      </>;
    }
  }
}

export function MobileRoom(props: Props) {
  const { section, headingRef, page, onPage } = props;
  const total = collections[section].length;
  const scroll = useRef<HTMLDivElement>(null);
  const swipe = useRef<{ x: number; y: number; id: number } | null>(null);
  const title = labSections.find(item => item.id === section)?.title;

  function select(index: number) {
    const next = (index + total) % total;
    if (next === page) return;
    const panel = scroll.current;
    if (panel) {
      panel.scrollTop = 0;
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        panel.animate([
          { transform: `translateX(${Math.sign(index - page) * 22}px)`, opacity: 0.4 },
          { transform: "translateX(0)", opacity: 1 },
        ], { duration: 190, easing: "ease-out" });
      }
    }
    onPage(next);
  }

  return <main id="lab-content" className={styles.room} data-section={section} aria-labelledby="lab-heading"
    onKeyDown={event => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        select(page + (event.key === "ArrowLeft" ? -1 : 1));
      }
    }}>
    <div className={styles.scroll} ref={scroll}
      onPointerDown={event => {
        if (!event.isPrimary || event.button !== 0 || (event.target as Element).closest("button, a")) return;
        swipe.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerCancel={() => { swipe.current = null; }}
      onPointerUp={event => {
        const start = swipe.current;
        if (!start || start.id !== event.pointerId) return;
        swipe.current = null;
        const dx = event.clientX - start.x;
        if (Math.abs(dx) > 32 && Math.abs(dx) > Math.abs(event.clientY - start.y)) {
          select(page + (dx < 0 ? 1 : -1));
        }
      }}>
      <h1 id="lab-heading" tabIndex={-1} ref={headingRef}>{title}</h1>
      <Page {...props} onPage={select} />
    </div>
    <div className={styles.pager}>
      <button aria-label="Previous item" onClick={() => select(page - 1)}>←</button>
      <span aria-live="polite" aria-atomic="true">{digits(page + 1)} / {digits(total)}</span>
      <button aria-label="Next item" onClick={() => select(page + 1)}>→</button>
    </div>
  </main>;
}
