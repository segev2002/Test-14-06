import { useState, useRef, useEffect } from 'react';
import './CustomDateTimePicker.css';

interface Props {
  name: string;
  value: string; // "YYYY-MM-DDTHH:mm"
  onChange: (name: string, value: string) => void;
  min?: string;
  error?: boolean;
}

const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'];
const HOURS = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'));
const MINUTES = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'));

export default function CustomDateTimePicker({ name, value, onChange, min, error }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const hourRef = useRef<HTMLDivElement>(null);
  const minRef = useRef<HTMLDivElement>(null);

  const parsed = value ? new Date(value) : null;
  const [viewYear, setViewYear] = useState(parsed?.getFullYear() ?? new Date().getFullYear());
  const [viewMonth, setViewMonth] = useState(parsed?.getMonth() ?? new Date().getMonth());

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Scroll time columns to selected value when popup opens
  useEffect(() => {
    if (!open || !parsed) return;
    const h = parsed.getHours();
    const m = parsed.getMinutes();
    if (hourRef.current) {
      const btn = hourRef.current.querySelectorAll('button')[h] as HTMLElement;
      if (btn) btn.scrollIntoView({ block: 'center' });
    }
    if (minRef.current) {
      const btn = minRef.current.querySelectorAll('button')[m] as HTMLElement;
      if (btn) btn.scrollIntoView({ block: 'center' });
    }
  }, [open]);

  const todayMidnight = new Date();
  todayMidnight.setHours(0, 0, 0, 0);

  const selMidnight = parsed ? new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate()) : null;
  const selH = parsed ? parsed.getHours() : -1;
  const selM = parsed ? parsed.getMinutes() : -1;

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const daysInPrev = new Date(viewYear, viewMonth, 0).getDate();

  const cells: { date: Date; cur: boolean }[] = [];
  for (let i = firstDay - 1; i >= 0; i--)
    cells.push({ date: new Date(viewYear, viewMonth - 1, daysInPrev - i), cur: false });
  for (let d = 1; d <= daysInMonth; d++)
    cells.push({ date: new Date(viewYear, viewMonth, d), cur: true });
  while (cells.length < 42)
    cells.push({ date: new Date(viewYear, viewMonth + 1, cells.length - firstDay - daysInMonth + 1), cur: false });

  const minMidnight = min ? new Date(min.slice(0, 10) + 'T00:00:00') : null;
  const isDisabled = (d: Date) => !!minMidnight && d < minMidnight;

  const buildValue = (date: Date, h: number, m: number) => {
    const y = date.getFullYear();
    const mo = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${mo}-${d}T${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  };

  const pickDate = (date: Date) => {
    const h = parsed?.getHours() ?? 0;
    const m = parsed?.getMinutes() ?? 0;
    onChange(name, buildValue(date, h, m));
  };

  const pickHour = (h: number) => {
    if (!parsed) return;
    onChange(name, buildValue(parsed, h, parsed.getMinutes()));
  };

  const pickMinute = (m: number) => {
    if (!parsed) return;
    onChange(name, buildValue(parsed, parsed.getHours(), m));
  };

  const goToday = () => {
    const t = new Date();
    setViewYear(t.getFullYear());
    setViewMonth(t.getMonth());
    const h = parsed?.getHours() ?? t.getHours();
    const m = parsed?.getMinutes() ?? 0;
    onChange(name, buildValue(t, h, m));
  };

  const display = parsed
    ? parsed.toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
    : 'dd/mm/yyyy, --:--';

  return (
    <div className={`cdtp ${error ? 'cdtp--error' : ''}`} ref={ref}>
      <div className="cdtp__input" onClick={() => setOpen(o => !o)}>
        <span className={`cdtp__value${!parsed ? ' cdtp__value--empty' : ''}`}>{display}</span>
        <svg className="cdtp__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
          <line x1="16" y1="2" x2="16" y2="6"/>
          <line x1="8" y1="2" x2="8" y2="6"/>
          <line x1="3" y1="10" x2="21" y2="10"/>
        </svg>
      </div>

      {open && (
        <div className="cdtp__popup">
          {/* Calendar */}
          <div className="cdtp__cal">
            <div className="cdtp__nav">
              <button type="button" className="cdtp__nav-btn" onClick={() => {
                if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
                else setViewMonth(m => m - 1);
              }}>‹</button>
              <span className="cdtp__nav-label">{MONTHS[viewMonth]} {viewYear}</span>
              <button type="button" className="cdtp__nav-btn" onClick={() => {
                if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
                else setViewMonth(m => m + 1);
              }}>›</button>
            </div>

            <div className="cdtp__grid">
              {DAYS.map((d, i) => <div key={i} className="cdtp__day-hdr">{d}</div>)}
              {cells.map((cell, i) => {
                const isToday = cell.date.getTime() === todayMidnight.getTime();
                const isSel = selMidnight && cell.date.getTime() === selMidnight.getTime();
                const dis = isDisabled(cell.date);
                return (
                  <button
                    key={i}
                    type="button"
                    disabled={dis}
                    className={[
                      'cdtp__day',
                      !cell.cur ? 'cdtp__day--other' : '',
                      isToday ? 'cdtp__day--today' : '',
                      isSel ? 'cdtp__day--sel' : '',
                      dis ? 'cdtp__day--dis' : '',
                    ].filter(Boolean).join(' ')}
                    onClick={() => !dis && pickDate(cell.date)}
                  >
                    {cell.date.getDate()}
                  </button>
                );
              })}
            </div>

            <div className="cdtp__footer">
              <button type="button" className="cdtp__footer-btn" onClick={() => onChange(name, '')}>Clear</button>
              <button type="button" className="cdtp__footer-btn cdtp__footer-btn--accent" onClick={goToday}>Today</button>
            </div>
          </div>

          {/* Time */}
          <div className="cdtp__time">
            <div className="cdtp__time-col" ref={hourRef}>
              {HOURS.map((h, i) => (
                <button
                  key={h}
                  type="button"
                  className={`cdtp__time-btn${selH === i ? ' cdtp__time-btn--sel' : ''}`}
                  onClick={() => pickHour(i)}
                >
                  {h}
                </button>
              ))}
            </div>
            <div className="cdtp__time-col" ref={minRef}>
              {MINUTES.map((m, i) => (
                <button
                  key={m}
                  type="button"
                  className={`cdtp__time-btn${selM === i ? ' cdtp__time-btn--sel' : ''}`}
                  onClick={() => pickMinute(i)}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
