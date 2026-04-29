import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Level } from '../types';

const STORAGE_KEY = 'jlpt-myanmar-progress-v1';

export interface ProgressState {
  selectedLevel: Level | null;
  completedIds: Record<string, number>;
  favorites: string[];
  notLearnedIds: string[];
  wrongCounts: Record<string, number>;
  onboardingDone: boolean;
}

const defaultState: ProgressState = {
  selectedLevel: null,
  completedIds: {},
  favorites: [],
  notLearnedIds: [],
  wrongCounts: {},
  onboardingDone: false,
};

function loadState(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultState };
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      ...defaultState,
      ...parsed,
      completedIds: parsed.completedIds ?? {},
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
      notLearnedIds: Array.isArray(parsed.notLearnedIds) ? parsed.notLearnedIds : [],
      wrongCounts: parsed.wrongCounts ?? {},
    };
  } catch {
    return { ...defaultState };
  }
}

interface ProgressContextValue extends ProgressState {
  hydrated: boolean;
  setSelectedLevel: (l: Level | null) => void;
  toggleFavorite: (id: string) => void;
  toggleNotLearned: (id: string) => void;
  markComplete: (id: string) => void;
  unmarkComplete: (id: string) => void;
  recordQuizWrong: (id: string) => void;
  recordQuizCorrect: (id: string) => void;
  finishOnboarding: () => void;
  clearAll: () => void;
  completionRatio: (totalUnitIds: string[]) => number;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(defaultState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(loadState());
    setHydrated(true);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const setSelectedLevel = useCallback((l: Level | null) => {
    setState((s) => ({ ...s, selectedLevel: l }));
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setState((s) => {
      const has = s.favorites.includes(id);
      return {
        ...s,
        favorites: has ? s.favorites.filter((x) => x !== id) : [...s.favorites, id],
      };
    });
  }, []);

  const toggleNotLearned = useCallback((id: string) => {
    setState((s) => {
      const has = s.notLearnedIds.includes(id);
      return {
        ...s,
        notLearnedIds: has ? s.notLearnedIds.filter((x) => x !== id) : [...s.notLearnedIds, id],
      };
    });
  }, []);

  const markComplete = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      completedIds: { ...s.completedIds, [id]: Date.now() },
    }));
  }, []);

  const unmarkComplete = useCallback((id: string) => {
    setState((s) => {
      const next = { ...s.completedIds };
      delete next[id];
      return { ...s, completedIds: next };
    });
  }, []);

  const recordQuizWrong = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      wrongCounts: { ...s.wrongCounts, [id]: (s.wrongCounts[id] ?? 0) + 1 },
    }));
  }, []);

  const recordQuizCorrect = useCallback((id: string) => {
    setState((s) => {
      const next = { ...s.wrongCounts };
      if (next[id] && next[id]! > 0) next[id] = next[id]! - 1;
      if (next[id] === 0) delete next[id];
      return { ...s, wrongCounts: next };
    });
  }, []);

  const finishOnboarding = useCallback(() => {
    setState((s) => ({ ...s, onboardingDone: true }));
  }, []);

  const clearAll = useCallback(() => {
    setState({ ...defaultState, onboardingDone: true });
  }, []);

  const completionRatio = useCallback(
    (totalUnitIds: string[]) => {
      if (totalUnitIds.length === 0) return 0;
      const done = totalUnitIds.filter((id) => state.completedIds[id]).length;
      return Math.round((done / totalUnitIds.length) * 100);
    },
    [state.completedIds],
  );

  const value = useMemo<ProgressContextValue>(
    () => ({
      ...state,
      hydrated,
      setSelectedLevel,
      toggleFavorite,
      toggleNotLearned,
      markComplete,
      unmarkComplete,
      recordQuizWrong,
      recordQuizCorrect,
      finishOnboarding,
      clearAll,
      completionRatio,
    }),
    [
      state,
      hydrated,
      setSelectedLevel,
      toggleFavorite,
      toggleNotLearned,
      markComplete,
      unmarkComplete,
      recordQuizWrong,
      recordQuizCorrect,
      finishOnboarding,
      clearAll,
      completionRatio,
    ],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
