import { useParams } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { my } from '../i18n/strings';
import type { Level } from '../types';

export function ListeningPlaceholderPage() {
  const { level } = useParams();
  const lv = (level === 'N4' ? 'N4' : 'N5') as Level;

  return (
    <Layout title={`${lv} · ${my.listening}`} backTo={`/level/${lv}`}>
      <div className="card">
        <p>{my.listeningSoon}</p>
        <p className="muted" style={{ marginBottom: 0 }}>
          နောက်ထပ်ဗားရှင်းတွင် အသံဖိုင်နှင့် မေးခွန်းများ ထည့်သွင်းသွားပါမည်။
        </p>
      </div>
    </Layout>
  );
}
