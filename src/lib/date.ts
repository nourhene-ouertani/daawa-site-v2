const DAYS = [
  "Dimanche",
  "Lundi",
  "Mardi",
  "Mercredi",
  "Jeudi",
  "Vendredi",
  "Samedi",
];

const MONTHS = [
  "janvier",
  "février",
  "mars",
  "avril",
  "mai",
  "juin",
  "juillet",
  "août",
  "septembre",
  "octobre",
  "novembre",
  "décembre",
];

/** Découpe une valeur `datetime-local` (YYYY-MM-DDTHH:mm) sans dépendre du fuseau. */
function parts(value: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(value);
  if (!m) return null;
  return {
    y: Number(m[1]),
    mo: Number(m[2]),
    d: Number(m[3]),
    h: Number(m[4]),
    mi: Number(m[5]),
  };
}

export function frDateFromInput(value: string): string {
  const p = parts(value);
  if (!p) return "";
  const dow = new Date(Date.UTC(p.y, p.mo - 1, p.d)).getUTCDay();
  return `${DAYS[dow]} ${p.d} ${MONTHS[p.mo - 1]} ${p.y}`;
}

export function frTimeFromInput(value: string): string {
  const p = parts(value);
  if (!p) return "";
  return `${String(p.h).padStart(2, "0")}h${String(p.mi).padStart(2, "0")}`;
}

/** La Tunisie est à UTC+1 toute l'année. */
export function toTunisIso(value: string): string {
  const p = parts(value);
  if (!p) return new Date().toISOString();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${p.y}-${pad(p.mo)}-${pad(p.d)}T${pad(p.h)}:${pad(p.mi)}:00+01:00`;
}

export function isoToInput(iso: string): string {
  return iso.slice(0, 16);
}
