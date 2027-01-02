import { useCallback, useState, type CSSProperties } from "react";
import type { LabSection } from "@/lib/lab";

// Each face has different proportions. Mobile sizes use the room width.
type Face = [name: string, heading: number, secondary: number, angle: number, tracking: number];
const faces: Record<LabSection, Face[]> = {
  life: [
    ["caveat", 20, 9.6, -4, 0],
    ["fraunces", 15, 7.2, -2, -.025],
    ["special-elite", 12.6, 6.6, -3, -.025],
  ],
  games: [
    ["silkscreen", 15.5, 4.75, 0, -.07],
    ["black-ops-one", 18, 6.5, -3, -.015],
    ["orbitron", 15.5, 5.3, 0, -.03],
  ],
  music: [
    ["monoton", 16.7, 7.6, 0, .005],
    ["bodoni-moda", 20, 9, -2, -.035],
    ["unbounded", 15, 6.7, 0, -.03],
  ],
  projects: [
    ["chakra-petch", 13.7, 6.7, 0, -.035],
    ["space-mono", 14.7, 6.5, 0, -.085],
    ["archivo-black", 13.2, 6.2, 0, -.055],
  ],
  odds: [
    ["permanent-marker", 13.3, 8, -4, -.025],
    ["rubik-mono-one", 8.7, 6.3, -3, -.05],
    ["chewy", 15.8, 8.8, -3, 0],
  ],
};

export function useRoomType(section: LabSection | null) {
  const [previous, setPrevious] = useState<LabSection | null>(null);
  const [round, setRound] = useState({ life: -1, games: -1, music: -1, projects: -1, odds: -1 });

  // Count entries from links, history and direct hashes alike. Paging and
  // crossing the desktop breakpoint keep the same type until the next visit.
  if (previous !== section) {
    setPrevious(section);
    if (section) setRound({ ...round, [section]: (round[section] + 1) % faces[section].length });
  }

  const prepare = useCallback((next: LabSection) => {
    const [face] = faces[next][(round[next] + 1) % faces[next].length];
    void document.fonts.load('1em "Lab ' + face + '"').catch(() => {});
  }, [round]);

  if (!section) return { prepare };
  const [name, heading, secondary, angle, tracking] = faces[section][Math.max(0, round[section])];
  const style = {
    "--room-font": '"Lab ' + name + '", var(--lab-display)',
    "--room-size": heading + "cqw",
    "--room-secondary": secondary + "cqw",
    "--room-angle": angle + "deg",
    "--room-tracking": tracking + "em",
  } as CSSProperties;

  return { name, style, prepare };
}
