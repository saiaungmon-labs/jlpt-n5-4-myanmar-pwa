import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { my } from '../i18n/strings';
import { reading } from '../data/content';
import type { Level } from '../types';
import { useProgress } from '../context/ProgressContext';
import { favoriteKey } from '../lib/ids';

export function ReadingDetailPage() {
  const { level, id } = useParams();
  const lv = (level === 'N4' ? 'N4' : 'N5') as Level;
  const item = reading.find((r) => r.id === id && r.level === lv);
  const [picked, setPicked] = useState<number | null>(null);

  const {
    markComplete,
    favorites,
    toggleFavorite,
    notLearnedIds,
    toggleNotLearned,
    recordQuizWrong,
  } = useProgress();

  const fk = item ? favoriteKey('reading', item.id) : '';
  const isFav = fk && favorites.includes(fk);
  const isNl = item ? notLearnedIds.includes(item.id) : false;

  if (!item) {
    return (
      <Layout title={my.reading} backTo={`/level/${lv}/reading`}>
        <p>မတွေ့ရှိပါ။</p>
      </Layout>
    );
  }

  const onPick = (idx: number) => {
    if (picked !== null) return;
    setPicked(idx);
    if (idx === item.correctIndex) {
      markComplete(item.id);
    } else {
      recordQuizWrong(item.id);
    }
  };

  const showResult = picked !== null;
  const isCorrect = picked === item.correctIndex;

  return (
    <Layout
      title={item.titleMy}
      backTo={`/level/${lv}/reading`}
      actions={
        <button type="button" className="btn btn-ghost btn-small" onClick={() => toggleFavorite(fk)}>
          {isFav ? my.favoriteRemove : my.favoriteAdd}
        </button>
      }
    >
      <div className="card">
        <h2>{my.passage}</h2>
        <p className="jp" lang="ja" style={{ whiteSpace: 'pre-wrap' }}>
          {item.passageJp}
        </p>
      </div>
      <div className="card">
        <h2>{my.question}</h2>
        <p>{item.questionMy}</p>
        {item.choicesJp.map((c, idx) => {
          let cls = 'choice';
          if (showResult) {
            if (idx === item.correctIndex) cls += ' correct';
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
        {showResult ? (
          <p style={{ marginTop: '1rem' }}>
            <strong>{my.explanation}:</strong> {item.explanationMy}
          </p>
        ) : null}
        {showResult && isCorrect ? (
          <p style={{ color: 'var(--success)' }}>✓ {my.categoryComplete}</p>
        ) : null}
      </div>
      <div className="nav-row">
        <Link to={`/level/${lv}/reading`} className="btn btn-ghost">
          {my.back}
        </Link>
        <button type="button" className="btn btn-ghost" onClick={() => toggleNotLearned(item.id)}>
          {my.notLearnedToggle}: {isNl ? 'ON' : 'OFF'}
        </button>
      </div>
    </Layout>
  );
}
