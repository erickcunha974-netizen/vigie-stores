// Cálculo de horário no fuso da barbearia, independente do fuso de quem visita.

const WEEKDAYS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];

/** Data e hora atuais no fuso informado. */
export function nowIn(timeZone, at = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    }).formatToParts(at).map((p) => [p.type, p.value]),
  );
  const y = +parts.year, m = +parts.month, d = +parts.day;
  return { y, m, d, hour: +parts.hour + +parts.minute / 60, weekday: new Date(Date.UTC(y, m - 1, d)).getUTCDay() };
}

const hh = (h) => `${Math.floor(h)}h${h % 1 ? String(Math.round((h % 1) * 60)).padStart(2, '0') : ''}`;

/** Próximo dia aberto a partir de amanhã. */
function nextOpening(hours, weekday) {
  for (let i = 1; i <= 7; i++) {
    const wd = (weekday + i) % 7;
    if (hours[wd]) return { label: i === 1 ? 'amanhã' : WEEKDAYS[wd], at: hours[wd][0] };
  }
  return null;
}

/** Status ao vivo: aberto agora? até quando? quando abre? */
export function openStatus({ hours, timeZone }, at) {
  const now = nowIn(timeZone, at);
  const today = hours[now.weekday];
  if (today && now.hour >= today[0] && now.hour < today[1]) {
    return { open: true, text: `Aberto até ${hh(today[1])}` };
  }
  if (today && now.hour < today[0]) {
    return { open: false, text: `Fechado · abre hoje às ${hh(today[0])}` };
  }
  const next = nextOpening(hours, now.weekday);
  return { open: false, text: next ? `Fechado · abre ${next.label} às ${hh(next.at)}` : 'Fechado' };
}

/** Opções de dia + período para o formulário, só em dias e períodos abertos e ainda por vir. */
export function bookingSlots({ hours, timeZone, periods, bookingDaysAhead }, at) {
  const now = nowIn(timeZone, at);
  const slots = [];
  for (let i = 0; i <= bookingDaysAhead; i++) {
    const date = new Date(Date.UTC(now.y, now.m - 1, now.d + i));
    const wd = date.getUTCDay();
    const day = hours[wd];
    if (!day) continue;
    const dd = String(date.getUTCDate()).padStart(2, '0');
    const mm = String(date.getUTCMonth() + 1).padStart(2, '0');
    const dayLabel = i === 0 ? 'Hoje' : i === 1 ? 'Amanhã' : WEEKDAYS[wd][0].toUpperCase() + WEEKDAYS[wd].slice(1);
    for (const p of periods) {
      const from = Math.max(p.from, day[0]);
      const to = Math.min(p.to, day[1]);
      if (to - from < 1) continue;
      if (i === 0 && now.hour > to - 1) continue; // período de hoje que já passou
      slots.push({
        value: `${date.getUTCFullYear()}-${mm}-${dd}|${p.id}`,
        label: `${dayLabel}, ${dd}/${mm} · ${p.label.toLowerCase()} (${hh(from)}–${hh(to)})`,
        group: `${dayLabel}, ${dd}/${mm}`,
      });
    }
  }
  return slots;
}
