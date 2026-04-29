import { Link, useParams } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { my } from '../i18n/strings';
import { useProgress } from '../context/ProgressContext';
import { filterByLevel, grammar, kanji, reading, vocab } from '../data/content';
import type { Level } from '../types';
import { useEffect } from 'react';

function unitIdsForLevel(level: Level): string[] {
  return [
    ...filterByLevel(vocab, level).map((v) => v.id),
    ...filterByLevel(grammar, level).map((g) => g.id),
    ...filterByLevel(reading, level).map((r) => r.id),
    ...filterByLevel(kanji, level).map((k) => k.id),
  ];
}

export function LevelMenuPage() {
  const { level } = useParams();
  const lv = level === 'N4' ? 'N4' : 'N5';
  const { setSelectedLevel, completionRatio, completedIds } = useProgress();

  useEffect(() => {
    setSelectedLevel(lv);
  }, [lv, setSelectedLevel]);

  const ids = unitIdsForLevel(lv);
  const pct = completionRatio(ids);
  const done = ids.filter((id) => completedIds[id]).length;

  return (
    <Layout title={`${lv} · ${my.categories}`} backTo="/">
      <div className="card">
        <p className="muted" style={{ margin: 0 }}>
          {my.progressSummary}: <strong>{pct}%</strong> ({done}/{ids.length})
        </p>
      </div>
      <div className="card">
        <h2>{my.categories}</h2>
        <ul className="list">
          <li className="list-item">
            <Link to={`/level/${lv}/vocab`}>{my.vocab}</Link>
          </li>
          <li className="list-item">
            <Link to={`/level/${lv}/grammar`}>{my.grammar}</Link>
          </li>
          <li className="list-item">
            <Link to={`/level/${lv}/reading`}>{my.reading}</Link>
          </li>
          <li className="list-item">
            <Link to={`/level/${lv}/kanji`}>{my.kanji}</Link>
          </li>
          <li className="list-item">
            <Link to={`/level/${lv}/listening`}>{my.listening}</Link>
          </li>
          <li className="list-item">
            <Link to={`/level/${lv}/mock`}>{my.mockExam}</Link>
          </li>
        </ul>
      </div>
    </Layout>
  );
}
