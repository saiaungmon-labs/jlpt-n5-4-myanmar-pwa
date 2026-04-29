import { Route, Routes } from 'react-router-dom';
import { useProgress } from './context/ProgressContext';
import { DisclaimerPage } from './pages/DisclaimerPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { GrammarDetailPage } from './pages/GrammarDetail';
import { GrammarListPage } from './pages/GrammarList';
import { HomePage } from './pages/Home';
import { KanjiDetailPage } from './pages/KanjiDetail';
import { KanjiListPage } from './pages/KanjiList';
import { LevelMenuPage } from './pages/LevelMenu';
import { ListeningPlaceholderPage } from './pages/ListeningPlaceholder';
import { MockExamPage } from './pages/MockExamPage';
import { NotFoundPage } from './pages/NotFound';
import { OnboardingPage } from './pages/Onboarding';
import { ProgressPage } from './pages/ProgressPage';
import { ReadingDetailPage } from './pages/ReadingDetail';
import { ReadingListPage } from './pages/ReadingList';
import { SettingsPage } from './pages/SettingsPage';
import { VocabDetailPage } from './pages/VocabDetail';
import { VocabListPage } from './pages/VocabList';

function RootGate() {
  const { onboardingDone, hydrated } = useProgress();
  if (!hydrated) {
    return (
      <div className="layout">
        <p className="muted" style={{ margin: '2rem auto', textAlign: 'center' }}>
          …
        </p>
      </div>
    );
  }
  if (!onboardingDone) return <OnboardingPage />;
  return <HomePage />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RootGate />} />
      <Route path="/progress" element={<ProgressPage />} />
      <Route path="/favorites" element={<FavoritesPage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="/disclaimer" element={<DisclaimerPage />} />
      <Route path="/level/:level" element={<LevelMenuPage />} />
      <Route path="/level/:level/vocab" element={<VocabListPage />} />
      <Route path="/level/:level/vocab/:id" element={<VocabDetailPage />} />
      <Route path="/level/:level/grammar" element={<GrammarListPage />} />
      <Route path="/level/:level/grammar/:id" element={<GrammarDetailPage />} />
      <Route path="/level/:level/reading" element={<ReadingListPage />} />
      <Route path="/level/:level/reading/:id" element={<ReadingDetailPage />} />
      <Route path="/level/:level/kanji" element={<KanjiListPage />} />
      <Route path="/level/:level/kanji/:id" element={<KanjiDetailPage />} />
      <Route path="/level/:level/listening" element={<ListeningPlaceholderPage />} />
      <Route path="/level/:level/mock" element={<MockExamPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
