import { useParams } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { my } from '../i18n/strings';
import { vocab } from '../data/content';
import type { Level } from '../types';
import { useProgress } from '../context/ProgressContext';
import { favoriteKey } from '../lib/ids';

export function VocabDetailPage() {
  const { level, id } = useParams();
  const lv = (level === 'N4' ? 'N4' : 'N5') as Level;
  const item = vocab.find((v) => v.id === id && v.level === lv);
  const {
    completedIds,
    markComplete,
    unmarkComplete,
    favorites,
    toggleFavorite,
    notLearnedIds,
    toggleNotLearned,
  } = useProgress();

  if (!item) {
    return (
      <Layout title={my.vocab} backTo={`/level/${lv}/vocab`}>
        <p>မတွေ့ရှိပါ။</p>
      </Layout>
    );
  }

  const fk = favoriteKey('vocab', item.id);
  const isFav = favorites.includes(fk);
  const isNl = notLearnedIds.includes(item.id);
  const isDone = Boolean(completedIds[item.id]);

  return (
    <Layout
      title={
        <span className="jp" lang="ja">
          {item.word}
        </span>
      }
      backTo={`/level/${lv}/vocab`}
      actions={
        <button type="button" className="btn btn-ghost btn-small" onClick={() => toggleFavorite(fk)}>
          {isFav ? my.favoriteRemove : my.favoriteAdd}
        </button>
      }
    >
      <div className="card">
        <p>
          <span className="jp" lang="ja" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
            {item.word}
          </span>
        </p>
        <p>
          {my.readingLabel}:{' '}
          <span className="jp" lang="ja">
            {item.reading}
          </span>
        </p>
        <p>
          {my.pos}:{' '}
          <span className="jp" lang="ja">
            {item.pos}
          </span>
        </p>
        <p>
          {my.meaning}: {item.meaningMy}
        </p>
        {item.noteMy ? <p className="muted">{item.noteMy}</p> : null}
        {item.exampleJp ? (
          <p>
            {my.example}:{' '}
            <span className="jp" lang="ja">
              {item.exampleJp}
            </span>
          </p>
        ) : null}
      </div>
      <div className="nav-row">
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => (isDone ? unmarkComplete(item.id) : markComplete(item.id))}
        >
          {isDone ? my.unmarkComplete : my.markComplete}
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => toggleNotLearned(item.id)}>
          {my.notLearnedToggle}: {isNl ? 'ON' : 'OFF'}
        </button>
      </div>
    </Layout>
  );
}
