import Layout from '@theme/Layout';
import { useState } from 'react';
import events from '../data/events';
import styles from './calendar.module.css';

const pad = (n: number) => String(n).padStart(2, '0');
const DAYS = ['H', 'K', 'Sze', 'Cs', 'P', 'Szo', 'V'];
const BORDER = '1px solid var(--ifm-color-emphasis-300)';

const toHours = (time: string) => {
  const [h, min] = time.split(':').map(Number);
  return h + min / 60;
};
const blockHeight = (start: string, end: string) => Math.min(24 + (toHours(end) - toHours(start)) * 16, 90);

const eventsOn = (date: string) =>
  events.filter((e) => e.date === date).sort((a, b) => toHours(a.start) - toHours(b.start));

const renderEvent = (e: (typeof events)[number], key: number) => (
  <div
    key={key}
    style={{
      minHeight: blockHeight(e.start, e.end),
      marginTop: 4,
      padding: 4,
      borderRadius: 8,
      fontSize: 12,
      lineHeight: 1.3,
      overflowWrap: 'anywhere',
      color: 'var(--ifm-color-primary-darkest)',
      background: 'var(--ifm-color-primary-lightest)',
    }}
  >
    <strong>
      {e.start}–{e.end}
    </strong>
    <div>{e.title}</div>
    <div>{e.location}</div>
  </div>
);

export default function CalendarPage() {
  const [month, setMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [selected, setSelected] = useState('');

  const y = month.getFullYear();
  const m = month.getMonth();
  const prefix = `${y}-${pad(m + 1)}-`;
  const blanks = (month.getDay() + 6) % 7;
  const length = new Date(y, m + 1, 0).getDate();
  const move = (step: number) => {
    setMonth(new Date(y, m + step, 1));
    setSelected('');
  };
  const now = new Date();
  const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

  return (
    <Layout title='Naptár'>
      <main className='container margin-vert--lg'>
        <div style={{ border: BORDER, borderRadius: 20, padding: 12, boxShadow: 'var(--ifm-global-shadow-lw)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <button className='button button--secondary' onClick={() => move(-1)}>
              ‹
            </button>
            <h2 style={{ margin: 0 }}>{month.toLocaleDateString('hu-HU', { month: 'long', year: 'numeric' })}</h2>
            <button className='button button--secondary' onClick={() => move(1)}>
              ›
            </button>
          </div>

          <div className={styles.grid}>
            {DAYS.map((d) => (
              <strong key={d} style={{ textAlign: 'center' }}>
                {d}
              </strong>
            ))}
            {Array.from({ length: blanks }, (_, i) => (
              <div key={`blank${i}`} />
            ))}
            {Array.from({ length }, (_, i) => {
              const date = prefix + pad(i + 1);
              const dayEvents = eventsOn(date);
              const classes = [styles.day, date === today && styles.today, date === selected && styles.selected]
                .filter(Boolean)
                .join(' ');
              return (
                <div key={date} className={classes} onClick={() => setSelected(date)}>
                  <div>{i + 1}</div>
                  {dayEvents.length > 0 && <span className={styles.dot} />}
                  <div className={styles.events}>{dayEvents.map(renderEvent)}</div>
                </div>
              );
            })}
          </div>

          <div className={styles.details}>
            {!selected && <p>Koppints egy napra az eseményekért.</p>}
            {selected && (
              <strong>
                {new Date(`${selected}T00:00`).toLocaleDateString('hu-HU', {
                  month: 'long',
                  day: 'numeric',
                  weekday: 'long',
                })}
              </strong>
            )}
            {selected && eventsOn(selected).length === 0 && <p>Nincs esemény.</p>}
            {eventsOn(selected).map(renderEvent)}
          </div>
        </div>
      </main>
    </Layout>
  );
}
