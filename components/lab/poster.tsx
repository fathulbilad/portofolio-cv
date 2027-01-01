import { motion } from "motion/react";
import { useRef, type MouseEvent, type PointerEvent } from "react";
import { labSections, type LabSection } from "@/lib/lab";
import styles from "./lab.module.css";

const contours: Record<LabSection, string> = {
  life: "M-40 177C16 198 65 149 126 179S209 159 274 175C320 190 372 239 410 191",
  games: "M-40 205C2 191 59 160 98 168S164 218 238 185C286 163 343 148 410 195",
  music: "M-40 154C33 232 66 151 127 174S187 148 244 174C317 213 353 154 410 180",
  projects: "M-40 178C34 139 50 180 122 193S243 153 294 174C360 202 370 186 410 165",
  odds: "M-40 175C33 244 76 144 150 180S231 155 291 175C339 192 375 217 410 164",
};

export function PosterInk({ mood, reduced }: { mood: LabSection; reduced: boolean }) {
  // Only the edge moves. CSS fills the rest of the screen with solid ink.
  const d = contours[mood] + "L410 245L-40 245Z";
  return <svg className={styles.posterInk} viewBox="0 0 360 220" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <pattern id="poster-dots" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(12)">
        <circle cx="2.5" cy="2.5" r="1.65" fill="#111011" />
      </pattern>
      <motion.path id="poster-wave" initial={false} animate={{ d }} transition={{ duration: reduced ? 0 : 0.26, ease: "easeOut" }} />
    </defs>
    <g fill="none" stroke="url(#poster-dots)" strokeLinejoin="round">
      <use href="#poster-wave" strokeWidth="66" strokeOpacity=".08" />
      <use href="#poster-wave" strokeWidth="50" strokeOpacity=".18" />
      <use href="#poster-wave" strokeWidth="36" strokeOpacity=".4" />
      <use href="#poster-wave" strokeWidth="23" strokeOpacity=".76" />
    </g>
    <use href="#poster-wave" fill="#111011" />
  </svg>;
}

// Capture on the original link so a tap keeps native link behavior. A drag
// previews full-width rows without reading the layout on each pointer move.
export function usePosterDrag(preview: (id: LabSection) => void) {
  const drag = useRef<{ id: number; x: number; y: number; top: number; height: number; row: number } | null>(null);
  const suppressClick = useRef(false);

  function onPointerDown(event: PointerEvent<HTMLElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClick.current = false;
    const link = (event.target as Element).closest("a");
    if (!link) return;
    link.setPointerCapture(event.pointerId);
    const { top, height } = event.currentTarget.getBoundingClientRect();
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, top, height, row: -1 };
    previewRow(event);
  }

  function previewRow(event: PointerEvent<HTMLElement>) {
    const start = drag.current;
    if (!start || start.id !== event.pointerId) return;
    if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > 8) suppressClick.current = true;
    const index = Math.floor((event.clientY - start.top) / start.height * labSections.length);
    const row = Math.max(0, Math.min(index, labSections.length - 1));
    if (row !== start.row) {
      start.row = row;
      preview(labSections[row].id);
    }
  }

  return {
    onPointerDown,
    onPointerMove: previewRow,
    onPointerUp(event: PointerEvent<HTMLElement>) {
      previewRow(event);
      drag.current = null;
    },
    onPointerCancel() { drag.current = null; },
    onClickCapture(event: MouseEvent<HTMLElement>) {
      if (event.detail && suppressClick.current) {
        event.preventDefault();
        event.stopPropagation();
      }
      suppressClick.current = false;
    },
  };
}
