import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { my } from '../i18n/strings';

export function NotFoundPage() {
  return (
    <Layout title="404" backTo="/">
      <p>စာမျက်နှာ မတွေ့ရှိပါ။</p>
      <Link to="/" className="btn btn-primary">
        {my.home}
      </Link>
    </Layout>
  );
}
