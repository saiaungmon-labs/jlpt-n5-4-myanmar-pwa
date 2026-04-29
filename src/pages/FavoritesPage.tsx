import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { my } from '../i18n/strings';
import { useProgress } from '../context/ProgressContext';
import { linkForFavorite, resolveFavoriteLabel } from '../lib/ids';

export function FavoritesPage() {
  const { favorites, toggleFavorite } = useProgress();

  return (
    <Layout title={my.favorites} backTo="/">
      {favorites.length === 0 ? (
        <p className="muted">အကြိုက်ထည့်ထားသော အကြောင်းအရာများ မရှိသေးပါ။</p>
      ) : (
        <ul className="list card" style={{ padding: '0 1rem' }}>
          {favorites.map((key) => {
            const to = linkForFavorite(key);
            const label = resolveFavoriteLabel(key);
            return (
              <li key={key} className="list-item" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {to ? (
                  <Link to={to} style={{ flex: 1 }}>
                    {label}
                  </Link>
                ) : (
                  <span style={{ flex: 1 }}>{label}</span>
                )}
                <button type="button" className="btn btn-ghost btn-small" onClick={() => toggleFavorite(key)}>
                  ×
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </Layout>
  );
}
