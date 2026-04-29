import { Link, useParams } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { my } from '../i18n/strings';
import { filterByLevel, vocab } from '../data/content';
import type { Level } from '../types';
import { useProgress } from '../context/ProgressContext';

export function VocabListPage() {
  const { level } = useParams();
  const lv = (level === 'N4' ? 'N4' : 'N5') as Level;
  const list = filterByLevel(vocab, lv);
  const { completedIds } = useProgress();

  const byCat = list.reduce<Record<string, typeof list>>((acc, v) => {
    acc[v.category] = acc[v.category] ?? [];
    acc[v.category]!.push(v);
    return acc;
  }, {});

  return (
    <Layout title={`${lv} · ${my.vocab}`} backTo={`/level/${lv}`}>
      {Object.entries(byCat).map(([cat, items]) => (
        <div key={cat} className="card">
          <h2>{cat}</h2>
          <ul className="list">
            {items.map((v) => (
              <li key={v.id} className="list-item">
                <Link to={`/level/${lv}/vocab/${v.id}`}>
                  <span>
                    <span className="jp" lang="ja">
                      {v.word}
                    </span>{' '}
                    <span className="muted">({v.reading})</span>
                  </span>
                  {completedIds[v.id] ? <span className="badge">{my.completed}</span> : null}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </Layout>
  );
}
