import { useParams } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { my } from '../i18n/strings';
import { kanji } from '../data/content';
import type { Level } from '../types';
import { useProgress } from '../context/ProgressContext';
import { favoriteKey } from '../lib/ids';

export function KanjiDetailPage() {
  const { level, id } = useParams();
  const lv = (level === 'N4' ? 'N4' : 'N5') as Level;
  const item = kanji.find((k) => k.id === id && k.level === lv);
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
      <Layout title={my.kanji} backTo={`/level/${lv}/kanji`}>
        <p>မတွေ့ရှိပါ။</p>
      </Layout>
    );
  }

  const fk = favoriteKey('kanji', item.id);
  const isFav = favorites.includes(fk);
  const isNl = notLearnedIds.includes(item.id);
  const isDone = Boolean(completedIds[item.id]);

  return (
    <Layout
      title={
        <span className="jp" lang="ja">
          {item.char}
        </span>
      }
      backTo={`/level/${lv}/kanji`}
      actions={
        <button type="button" className="btn btn-ghost btn-small" onClick={() => toggleFavorite(fk)}>
          {isFav ? my.favoriteRemove : my.favoriteAdd}
        </button>
      }
    >
      <div className="card">
        <p style={{ fontSize: '3rem', margin: 0 }} className="jp" lang="ja">
          {item.char}
        </p>
        <p>
          {my.onYomiLabel}:{' '}
          <span className="jp" lang="ja">
            {item.onYomi}
          </span>
        </p>
        <p>
          {my.kunYomiLabel}:{' '}
          <span className="jp" lang="ja">
            {item.kunYomi}
          </span>
        </p>
        <p>
          {my.meaning}: {item.meaningMy}
        </p>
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
