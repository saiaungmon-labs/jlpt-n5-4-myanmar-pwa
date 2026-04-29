import { Link, useParams } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { my } from '../i18n/strings';
import { filterByLevel, reading } from '../data/content';
import type { Level } from '../types';
import { useProgress } from '../context/ProgressContext';

export function ReadingListPage() {
  const { level } = useParams();
  const lv = (level === 'N4' ? 'N4' : 'N5') as Level;
  const list = filterByLevel(reading, lv);
  const { completedIds } = useProgress();

  return (
    <Layout title={`${lv} · ${my.reading}`} backTo={`/level/${lv}`}>
      <ul className="list card" style={{ padding: '0 1rem' }}>
        {list.map((r) => (
          <li key={r.id} className="list-item">
            <Link to={`/level/${lv}/reading/${r.id}`}>
              <span>{r.titleMy}</span>
              {completedIds[r.id] ? <span className="badge">{my.completed}</span> : null}
            </Link>
          </li>
        ))}
      </ul>
    </Layout>
  );
}
