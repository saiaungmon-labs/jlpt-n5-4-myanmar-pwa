import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { my } from '../i18n/strings';

export function DisclaimerPage() {
  return (
    <Layout title={my.disclaimer} backTo="/">
      <div className="card">
        <p>
          ဤအက်ပ်သည် ဂျပန်စာပေစွမ်းရည် စမ်းသပ်ခြင်း (JLPT) ၏ တရားဝင်အက်ပ် သို့မဟုတ် တရားဝင်မေးခွန်းစုစည်းမှု
          <strong> မဟုတ်ပါ</strong>။
        </p>
        <p>
          မေးခွန်းများနှင့် လေ့ကျင့်ခန်းများကို သင်တန်းသုံးရည်ရွယ်ချက်အတွက် မူရင်းရေးသားထားပြီး စာမေးပွဲပုံစံအတိုင်း
          လေ့လာရန် ကူညီပေးရန် သာဖြစ်သည်။
        </p>
        <p className="muted" style={{ marginBottom: 0 }}>
          “JLPT” စသော အမည်များကို သက်ဆိုင်ရာ သတ်မှတ်ချက်များနှင့်အညီ အသုံးပြုထားပါသည်။
        </p>
      </div>
      <Link to="/" className="btn btn-primary">
        {my.home}
      </Link>
    </Layout>
  );
}
