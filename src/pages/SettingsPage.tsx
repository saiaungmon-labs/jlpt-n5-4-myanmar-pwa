import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { my } from '../i18n/strings';
import { useProgress } from '../context/ProgressContext';

export function SettingsPage() {
  const { clearAll } = useProgress();

  return (
    <Layout title={my.settings} backTo="/">
      <div className="card">
        <p>{my.privacyNote}</p>
        <p className="muted">{my.installHint}</p>
      </div>
      <div className="card">
        <Link to="/disclaimer">{my.disclaimer}</Link>
      </div>
      <div className="card">
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => {
            if (window.confirm(my.clearStorageConfirm)) clearAll();
          }}
        >
          {my.clearStorage}
        </button>
      </div>
    </Layout>
  );
}
