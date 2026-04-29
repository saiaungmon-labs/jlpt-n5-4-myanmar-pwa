import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { my } from '../i18n/strings';
import { useProgress } from '../context/ProgressContext';

export function HomePage() {
  const { selectedLevel } = useProgress();

  return (
    <Layout title={my.home}>
      <div className="card">
        <h2>{my.chooseLevel}</h2>
        <div className="nav-row">
          <Link to="/level/N5" className="btn btn-primary">
            {my.levelN5}
          </Link>
          <Link to="/level/N4" className="btn btn-primary">
            {my.levelN4}
          </Link>
        </div>
        {selectedLevel ? (
          <p style={{ marginTop: '1rem' }}>
            <Link to={`/level/${selectedLevel}`} className="pill">
              {my.continueLearning}: {selectedLevel}
            </Link>
          </p>
        ) : null}
      </div>
      <div className="card">
        <h2>{my.categories}</h2>
        <ul className="list">
          <li className="list-item">
            <Link to="/progress">{my.progress}</Link>
          </li>
          <li className="list-item">
            <Link to="/favorites">{my.favorites}</Link>
          </li>
          <li className="list-item">
            <Link to="/settings">{my.settings}</Link>
          </li>
        </ul>
      </div>
    </Layout>
  );
}
