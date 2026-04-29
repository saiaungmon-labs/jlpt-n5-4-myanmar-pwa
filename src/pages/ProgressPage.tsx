import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { my } from '../i18n/strings';
import { useProgress } from '../context/ProgressContext';
import { filterByLevel, grammar, kanji, reading, vocab } from '../data/content';
import type { Level } from '../types';

function unitIds(level: Level): string[] {
  return [
    ...filterByLevel(vocab, level).map((v) => v.id),
    ...filterByLevel(grammar, level).map((g) => g.id),
    ...filterByLevel(reading, level).map((r) => r.id),
    ...filterByLevel(kanji, level).map((k) => k.id),
  ];
}

export function ProgressPage() {
  const { completedIds, wrongCounts, completionRatio } = useProgress();

  const levels: Level[] = ['N5', 'N4'];
  const weak = Object.entries(wrongCounts)
    .filter(([, n]) => (n ?? 0) > 0)
    .sort((a, b) => (b[1] ?? 0) - (a[1] ?? 0))
    .slice(0, 8);

  const weakLabels = weak.map(([id, n]) => {
    const g = grammar.find((x) => x.id === id);
    if (g) return { id, label: g.titleMy, n: n!, to: `/level/${g.level}/grammar/${id}` };
    const r = reading.find((x) => x.id === id);
    if (r) return { id, label: r.titleMy, n: n!, to: `/level/${r.level}/reading/${id}` };
    return { id, label: id, n: n!, to: '/' };
  });

  return (
    <Layout title={my.progress} backTo="/">
      {levels.map((lv) => {
        const ids = unitIds(lv);
        const pct = completionRatio(ids);
        const done = ids.filter((id) => completedIds[id]).length;
        return (
          <div key={lv} className="card">
            <h2>
              {lv} — {pct}%
            </h2>
            <p className="muted" style={{ marginTop: 0 }}>
              {my.unitsCompleted}: {done}/{ids.length}
            </p>
            <Link to={`/level/${lv}`} className="btn btn-ghost btn-small">
              {my.continueLearning}
            </Link>
          </div>
        );
      })}
      <div className="card">
        <h2>{my.weakAreas}</h2>
        {weakLabels.length === 0 ? (
          <p className="muted">{my.noWeakYet}</p>
        ) : (
          <ul className="list">
            {weakLabels.map((w) => (
              <li key={w.id} className="list-item">
                <Link to={w.to}>
                  {w.label} <span className="muted">({w.n})</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Layout>
  );
}
