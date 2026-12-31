import Link from '@docusaurus/Link';
import { useEffect, useState } from 'react';
import events from '../data/events';

export default function NearestEvents() {
  const [next, setNext] = useState<typeof events>([]);

  useEffect(() => {
    const now = new Date();
    setNext(
      events
        .filter((e) => new Date(`${e.date}T${e.end}`) > now)
        .sort((a, b) => `${a.date}${a.start}`.localeCompare(`${b.date}${b.start}`))
        .slice(0, 3)
    );
  }, []);

  if (next.length === 0) return null;

  return (
    <section className='margin-bottom--xl'>
      <h2 className='text--center'>Következő események</h2>
      <div className='row'>
        {next.map((e) => (
          <div key={`${e.date}${e.start}${e.title}`} className='col col--4 margin-bottom--md'>
            <div className='card shadow--md' style={{ height: '100%' }}>
              <div className='card__body'>
                <h3>{e.title}</h3>
                <div>
                  📅{' '}
                  {new Date(`${e.date}T00:00`).toLocaleDateString('hu-HU', {
                    month: 'long',
                    day: 'numeric',
                    weekday: 'long',
                  })}
                </div>
                <div>
                  🕕 {e.start}–{e.end}
                </div>
                <div>📍 {e.location}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className='text--center'>
        <Link to='/calendar'>Teljes naptár →</Link>
      </div>
    </section>
  );
}
