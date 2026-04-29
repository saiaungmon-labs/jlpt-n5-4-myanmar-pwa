import { Link, useParams } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { my } from '../i18n/strings';
import { filterByLevel, kanji } from '../data/content';
import type { Level } from '../types';
import { useProgress } from '../context/ProgressContext';

export function KanjiListPage() {
  const { level } = useParams();
  const lv = (level === 'N4' ? 'N4' : 'N5') as Level;
  const list = filterByLevel(kanji, lv);
  const { completedIds } = useProgress();

  return (
    <Layout title={`${lv} · ${my.kanji}`} backTo={`/level/${lv}`}>
      <ul className="list card" style={{ padding: '0 1rem' }}>
        {list.map((k) => (
          <li key={k.id} className="list-item">
            <Link to={`/level/${lv}/kanji/${k.id}`}>
              <span className="jp" lang="ja" style={{ fontSize: '1.5rem' }}>
                {k.char}
              </span>
              <span>{k.meaningMy}</span>
              {completedIds[k.id] ? <span className="badge">{my.completed}</span> : null}
            </Link>
          </li>
        ))}
      </ul>
    </Layout>
  );
}
