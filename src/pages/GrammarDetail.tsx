import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { my } from '../i18n/strings';
import { grammar } from '../data/content';
import type { Level } from '../types';
import { useProgress } from '../context/ProgressContext';
import { favoriteKey } from '../lib/ids';

export function GrammarDetailPage() {
  const { level, id } = useParams();
  const lv = (level === 'N4' ? 'N4' : 'N5') as Level;
  const item = grammar.find((g) => g.id === id && g.level === lv);
  const [picked, setPicked] = useState<number | null>(null);
  const [showExplain, setShowExplain] = useState(false);

  const {
    markComplete,
    favorites,
    toggleFavorite,
    notLearnedIds,
    toggleNotLearned,
    recordQuizWrong,
    recordQuizCorrect,
  } = useProgress();

  const fk = item ? favoriteKey('grammar', item.id) : '';
  const isFav = fk && favorites.includes(fk);
  const isNl = item ? notLearnedIds.includes(item.id) : false;

  const correct = useMemo(() => {
    if (picked === null || !item) return null;
    return picked === item.quiz.correctIndex;
  }, [picked, item]);

  if (!item) {
    return (
      <Layout title={my.grammar} backTo={`/level/${lv}/grammar`}>
        <p>မတွေ့ရှိပါ။</p>
      </Layout>
    );
  }

  const onPick = (idx: number) => {
    if (picked !== null) return;
    setPicked(idx);
    setShowExplain(true);
    if (idx === item.quiz.correctIndex) {
      recordQuizCorrect(item.id);
      markComplete(item.id);
    } else {
      recordQuizWrong(item.id);
    }
  };

  return (
    <Layout
      title={item.titleMy}
      backTo={`/level/${lv}/grammar`}
      actions={
        <button type="button" className="btn btn-ghost btn-small" onClick={() => toggleFavorite(fk)}>
          {isFav ? my.favoriteRemove : my.favoriteAdd}
        </button>
      }
    >
      <div className="card">
        <p className="muted" style={{ marginTop: 0 }}>
          {item.summaryMy}
        </p>
        <p>{item.explanationMy}</p>
        <h2 style={{ fontSize: '1rem', color: 'var(--primary)' }}>{my.example}</h2>
        <ul className="list">
          {item.examples.map((ex, i) => (
            <li key={i} className="list-item" style={{ border: 'none', padding: '0.35rem 0' }}>
              <span className="jp" lang="ja">
                {ex.jp}
              </span>
              {ex.reading ? (
                <div className="muted jp" lang="ja">
                  {ex.reading}
                </div>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
      <div className="card">
        <h2>{my.quiz}</h2>
        <p>{item.quiz.promptMy}</p>
        {item.quiz.choicesJp.map((c, idx) => {
          let cls = 'choice';
          if (picked !== null) {
            if (idx === item.quiz.correctIndex) cls += ' correct';
            else if (idx === picked) cls += ' wrong';
          }
          return (
            <button
              key={idx}
              type="button"
              className={`choice jp ${cls}`}
              lang="ja"
              onClick={() => onPick(idx)}
            >
              {c}
            </button>
          );
        })}
        {showExplain ? (
          <p style={{ marginTop: '1rem' }}>
            <strong>{my.explanation}:</strong> {item.quiz.explainMy}
          </p>
        ) : null}
        {correct === true ? (
          <p className="muted" style={{ color: 'var(--success)' }}>
            ✓ {my.categoryComplete}
          </p>
        ) : null}
      </div>
      <div className="nav-row">
        <Link to={`/level/${lv}/grammar`} className="btn btn-ghost">
          {my.back}
        </Link>
        <button type="button" className="btn btn-ghost" onClick={() => toggleNotLearned(item.id)}>
          {my.notLearnedToggle}: {isNl ? 'ON' : 'OFF'}
        </button>
      </div>
    </Layout>
  );
}
