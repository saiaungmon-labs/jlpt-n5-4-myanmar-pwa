import { Link, useNavigate } from 'react-router-dom';
import { my } from '../i18n/strings';
import { useProgress } from '../context/ProgressContext';
import type { Level } from '../types';

export function OnboardingPage() {
  const { setSelectedLevel, finishOnboarding, selectedLevel } = useProgress();
  const navigate = useNavigate();

  const pick = (level: Level) => {
    setSelectedLevel(level);
    finishOnboarding();
    navigate(`/level/${level}`);
  };

  return (
    <div className="layout">
      <header className="layout-header">
        <h1>{my.appTitle}</h1>
      </header>
      <main className="layout-main">
        <div className="card">
          <h2>{my.chooseLevel}</h2>
          <p className="muted">
            JLPT N5 နှင့် N4 အတွက် စကားလုံး၊ သဒ္ဒါ၊ ဖတ်ရှုရေး လေ့ကျင့်ခန်းများ ပါဝင်ပါသည်။
          </p>
          <div className="nav-row" style={{ marginTop: '1rem' }}>
            <button type="button" className="btn btn-primary" onClick={() => pick('N5')}>
              {my.levelN5}
            </button>
            <button type="button" className="btn btn-primary" onClick={() => pick('N4')}>
              {my.levelN4}
            </button>
          </div>
          {selectedLevel ? (
            <p className="muted" style={{ marginTop: '1rem' }}>
              <Link to={`/level/${selectedLevel}`}>{my.continueLearning}</Link>
            </p>
          ) : null}
        </div>
        <div className="card">
          <p className="muted" style={{ margin: 0 }}>
            {my.disclaimerShort} — <Link to="/disclaimer">{my.disclaimer}</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
