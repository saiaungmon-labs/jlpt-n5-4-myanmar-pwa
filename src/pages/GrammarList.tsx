import { Link, useParams } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { my } from '../i18n/strings';
import { filterByLevel, grammar } from '../data/content';
import type { Level } from '../types';
import { useProgress } from '../context/ProgressContext';

export function GrammarListPage() {
  const { level } = useParams();
  const lv = (level === 'N4' ? 'N4' : 'N5') as Level;
  const list = filterByLevel(grammar, lv);
  const { completedIds } = useProgress();

  return (
    <Layout title={`${lv} · ${my.grammar}`} backTo={`/level/${lv}`}>
      <ul className="list card" style={{ padding: '0 1rem' }}>
        {list.map((g) => (
          <li key={g.id} className="list-item">
            <Link to={`/level/${lv}/grammar/${g.id}`}>
              <span>{g.titleMy}</span>
              {completedIds[g.id] ? <span className="badge">{my.completed}</span> : null}
            </Link>
          </li>
        ))}
      </ul>
    </Layout>
  );
}
