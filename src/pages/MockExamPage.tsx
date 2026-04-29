import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { my } from '../i18n/strings';
import { filterByLevel, grammar, reading } from '../data/content';
import type { Level } from '../types';

type Q =
  | { kind: 'grammar'; id: string; promptMy: string; choicesJp: string[]; correctIndex: number; explainMy: string }
  | {
      kind: 'reading';
      id: string;
      passageJp: string;
      questionMy: string;
      choicesJp: string[];
      correctIndex: number;
      explanationMy: string;
    };

function buildQuiz(level: Level): Q[] {
  const g = filterByLevel(grammar, level);
  const r = filterByLevel(reading, level);
  const qs: Q[] = [];
  g.slice(0, 2).forEach((item) => {
    qs.push({
      kind: 'grammar',
      id: item.id,
      promptMy: item.quiz.promptMy,
      choicesJp: item.quiz.choicesJp,
      correctIndex: item.quiz.correctIndex,
      explainMy: item.quiz.explainMy,
    });
  });
  r.slice(0, 1).forEach((item) => {
    qs.push({
      kind: 'reading',
      id: item.id,
      passageJp: item.passageJp,
      questionMy: item.questionMy,
      choicesJp: item.choicesJp,
      correctIndex: item.correctIndex,
      explanationMy: item.explanationMy,
    });
  });
  return qs;
}

export function MockExamPage() {
  const { level } = useParams();
  const lv = (level === 'N4' ? 'N4' : 'N5') as Level;
  const questions = useMemo(() => buildQuiz(lv), [lv]);
  const [minutes, setMinutes] = useState(15);
  const [started, setStarted] = useState(false);
  const [deadline, setDeadline] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [submitted, setSubmitted] = useState(false);
  const [, setTick] = useState(0);

  useEffect(() => {
    if (!started || submitted || !deadline) return;
    const t = window.setInterval(() => {
      setTick((x) => x + 1);
      if (Date.now() >= deadline) {
        setSubmitted(true);
        window.clearInterval(t);
      }
    }, 1000);
    return () => window.clearInterval(t);
  }, [started, submitted, deadline]);

  const remainingSec =
    started && deadline && !submitted
      ? Math.max(0, Math.floor((deadline - Date.now()) / 1000))
      : null;

  const start = () => {
    setStarted(true);
    setDeadline(Date.now() + minutes * 60 * 1000);
    setAnswers(questions.map(() => null));
    setSubmitted(false);
  };

  const submit = () => {
    setSubmitted(true);
  };

  const score = useMemo(() => {
    if (!submitted) return null;
    let ok = 0;
    questions.forEach((q, i) => {
      if (answers[i] === q.correctIndex) ok += 1;
    });
    return ok;
  }, [submitted, questions, answers]);

  return (
    <Layout title={`${lv} · ${my.mockExam}`} backTo={`/level/${lv}`}>
      {!started ? (
        <div className="card">
          <p className="muted">{my.mockTime}</p>
          <label htmlFor="mock-min" className="muted">
            {my.mockTime}
          </label>
          <div style={{ marginTop: '0.5rem' }}>
            <input
              id="mock-min"
              type="number"
              min={5}
              max={90}
              value={minutes}
              onChange={(e) => setMinutes(Number(e.target.value) || 5)}
              style={{ width: '5rem', padding: '0.5rem', fontSize: '1rem' }}
            />
          </div>
          <button type="button" className="btn btn-primary" style={{ marginTop: '1rem' }} onClick={start}>
            {my.mockStart}
          </button>
        </div>
      ) : (
        <>
          {remainingSec !== null && !submitted ? (
            <div className="card">
              <p style={{ margin: 0 }}>
                ကျန်ချိန်: <strong>{Math.floor(remainingSec / 60)}</strong> မိနစ်{' '}
                <strong>{remainingSec % 60}</strong> စက္ကန့်
              </p>
            </div>
          ) : null}
          {questions.map((q, qi) => (
            <div key={`${q.kind}-${q.id}`} className="card">
              <p className="badge">
                {qi + 1}/{questions.length}
              </p>
              {q.kind === 'reading' ? (
                <>
                  <h2>{my.passage}</h2>
                  <p className="jp" lang="ja" style={{ whiteSpace: 'pre-wrap' }}>
                    {q.passageJp}
                  </p>
                  <h2>{my.question}</h2>
                  <p>{q.questionMy}</p>
                </>
              ) : (
                <>
                  <h2>{my.quiz}</h2>
                  <p>{q.promptMy}</p>
                </>
              )}
              {q.choicesJp.map((c, idx) => {
                const picked = answers[qi];
                let cls = 'choice';
                if (submitted) {
                  if (idx === q.correctIndex) cls += ' correct';
                  else if (picked === idx) cls += ' wrong';
                } else if (picked === idx) cls += ' correct';
                return (
                  <button
                    key={idx}
                    type="button"
                    className={`choice jp ${cls}`}
                    lang="ja"
                    disabled={submitted}
                    onClick={() => {
                      if (submitted) return;
                      setAnswers((prev) => {
                        const next = [...prev];
                        next[qi] = idx;
                        return next;
                      });
                    }}
                  >
                    {c}
                  </button>
                );
              })}
              {submitted ? (
                <p className="muted" style={{ marginTop: '0.75rem' }}>
                  <strong>{my.explanation}:</strong>{' '}
                  {q.kind === 'reading' ? q.explanationMy : q.explainMy}
                </p>
              ) : null}
            </div>
          ))}
          {!submitted ? (
            <button type="button" className="btn btn-primary" onClick={submit}>
              {my.mockSubmit}
            </button>
          ) : (
            <div className="card">
              <h2>
                {my.mockScore}: {score}/{questions.length}
              </h2>
              <Link to={`/level/${lv}`} className="btn btn-ghost">
                {my.back}
              </Link>
            </div>
          )}
        </>
      )}
    </Layout>
  );
}
