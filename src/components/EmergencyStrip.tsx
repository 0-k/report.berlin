import type { UiText } from '../data/ui';

export default function EmergencyStrip({ t }: { t: UiText }) {
  const numbers = [
    { number: '112', label: t.fire },
    { number: '110', label: t.police },
  ];
  return (
    <aside aria-label={t.emergency} className="on-dark bg-ink text-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-2 sm:justify-start sm:gap-6">
        <p className="flex items-center gap-2 font-display text-lg font-semibold uppercase tracking-wide">
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-alarm" />
          {t.emergency}
        </p>
        <div className="flex items-center gap-2 sm:gap-5">
          {numbers.map((n) => (
            <a
              key={n.number}
              href={`tel:${n.number}`}
              aria-label={`${t.call} ${n.number}: ${n.label}`}
              className="group flex items-center gap-2"
            >
              <span className="bg-alarm px-2 font-display text-xl font-extrabold leading-7 tracking-wide group-hover:bg-white group-hover:text-alarm">
                {n.number}
              </span>
              <span className="hidden text-sm text-white/85 group-hover:text-white sm:inline">
                {n.label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}
