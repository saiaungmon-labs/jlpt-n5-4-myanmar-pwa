import type { GrammarItem, KanjiItem, Level, ReadingItem, VocabItem } from '../types';

export const vocab: VocabItem[] = [
  {
    id: 'n5-v1',
    level: 'N5',
    word: '水',
    reading: 'みず',
    pos: '名詞',
    meaningMy: 'ရေ',
    noteMy: 'အသုံးများသော နာမဝိစ္စီ။',
    exampleJp: '水を飲みます。',
    category: 'နေ့စဉ်ဘဝ',
  },
  {
    id: 'n5-v2',
    level: 'N5',
    word: '食べる',
    reading: 'たべる',
    pos: '動詞',
    meaningMy: 'စားသည်',
    exampleJp: 'ごはんを食べます。',
    category: 'နေ့စဉ်ဘဝ',
  },
  {
    id: 'n5-v3',
    level: 'N5',
    word: '学校',
    reading: 'がっこう',
    pos: '名詞',
    meaningMy: 'ကျောင်း',
    exampleJp: '学校へ行きます。',
    category: 'နေရာ',
  },
  {
    id: 'n4-v1',
    level: 'N4',
    word: '説明',
    reading: 'せつめい',
    pos: '名詞・動詞',
    meaningMy: 'ရှင်းလင်းချက် / ရှင်းလင်းပြသည်',
    exampleJp: '先生が説明します。',
    category: 'စာသင်ခန်း',
  },
  {
    id: 'n4-v2',
    level: 'N4',
    word: '予定',
    reading: 'よてい',
    pos: '名詞',
    meaningMy: 'အစီအစဉ်',
    exampleJp: '明日の予定はありますか。',
    category: 'အချိန်',
  },
];

export const grammar: GrammarItem[] = [
  {
    id: 'n5-g1',
    level: 'N5',
    titleMy: '～は / ～です',
    summaryMy: 'အကြောင်းအရာကို မိတ်ဆက်ရန် သုံးသော အခြေခံဖွဲ့စည်းပုံ။',
    explanationMy:
      '「は」 သည် အကြောင်းအရာကို ပြသပေးသည်။ 「です」 သည် ဖော်ပြချက်ကို ချောမွေ့စေသည်။ နောက်ဆုံးတွင် 「です」 ထားရပြီး မေးခွန်းဆိုလျှင် 「ですか」 ဖြစ်သည်။',
    examples: [
      { jp: 'わたしは学生です。', reading: 'わたしは がくせい です。' },
      { jp: 'これは本ですか。', reading: 'これは ほん ですか。' },
    ],
    quiz: {
      promptMy: 'အောက်ပါတွင် သင့်တော်သော စာကြောင်းကို ရွေးပါ။',
      choicesJp: ['わたしは先生です。', 'わたし先生です。', 'わたしは先生。'],
      correctIndex: 0,
      explainMy:
        '「は」と「です」 ပေါင်းစပ်သုံးရပါသည်။ ဒုတိယရွေးချယ်မှုတွင် ပါဝင်စရာ မရှိပါ။',
    },
  },
  {
    id: 'n5-g2',
    level: 'N5',
    titleMy: 'を（အကြောင်းတမံ）',
    summaryMy: 'ကြိယာ၏ အရာဝတ္ထုကို ပြသရန် သုံးသည်။',
    explanationMy:
      '「を」 သည် တိုက်ရိုက်အရာဝတ္ထုကို ညွှန်ပြပြီး ကြိယာနှင့် ဆက်စပ်သည်။ ဥပမာ စားခြင်း၊ သောက်ခြင်း၊ ဖတ်ခြင်း စသည်။',
    examples: [
      { jp: 'パンを食べます。' },
      { jp: '本を読みます。', reading: 'ほんを よみます。' },
    ],
    quiz: {
      promptMy: '「本を読みます」 နှင့် တူညီသော ဖွဲ့စည်းပုံ ရွေးပါ။',
      choicesJp: ['映画を見ます。', '映画に見ます。', '映画で見ます。'],
      correctIndex: 0,
      explainMy: 'အရာဝတ္ထုကို 「を」 ဖြင့် ဆက်သွယ်ပါ။',
    },
  },
  {
    id: 'n4-g1',
    level: 'N4',
    titleMy: '～たことがある',
    summaryMy: 'အတွေ့အကြုံ ရှိခဲ့ဖူးကြောင်း ဖော်ပြသည်။',
    explanationMy:
      'ကြိယာ၏ 「た」 ပုံနှင့် 「ことがある」 ပေါင်းစပ်ခြင်းဖြင့် အတိတ်တွေ့ကြုံမှု ရှိခဲ့ဖူးကြောင်း ပြောဆိုသည်။ ငြင်းပယ်ရန် 「ことがない」 သုံးနိုင်သည်။',
    examples: [
      { jp: '日本に行ったことがあります。', reading: 'にほんに いったことが あります。' },
      { jp: 'この映画を見たことがありません。' },
    ],
    quiz: {
      promptMy: '「ဖူးကြောင်း မရှိပါ」 ဟု ပြောရန် သင့်တော်သော စာကြောင်း။',
      choicesJp: [
        '京都へ行ったことがありません。',
        '京都へ行くことがありません。',
        '京都へ行ったことがあります。',
      ],
      correctIndex: 0,
      explainMy: '「たことがありません」 သည် အတိတ် အတွေ့အကြုံ မရှိခဲ့ဟု အဓိပ္ပါယ်ရသည်။',
    },
  },
];

export const reading: ReadingItem[] = [
  {
    id: 'n5-r1',
    level: 'N5',
    titleMy: 'နေ့လည်စာ',
    passageJp:
      'きょうは日曜日です。わたしはうちで本を読みます。あしたは学校へ行きます。',
    questionMy: 'ယနေ့ ဘာနေ့လဲ။',
    choicesJp: ['月曜日', '日曜日', '土曜日'],
    correctIndex: 1,
    explanationMy:
      'စာပိုဒ်အစတွင် 「きょうは日曜日です」 ဟု ရေးထားသည်။ ထို့ကြောင့် အဖြေမှာ 「日曜日」 ဖြစ်သည်။',
  },
  {
    id: 'n4-r1',
    level: 'N4',
    titleMy: 'စာတိုက်',
    passageJp:
      '町の中に新しい図書館ができました。休みの日には多くの人が本を借りに来ます。静かに勉強できる席もあります。',
    questionMy: 'ဤစာပိုဒ်အရ လူများသည် ဘာလုပ်ရန် လာကြသလဲ။',
    choicesJp: ['映画を見る', '本を借りる', '買い物をする'],
    correctIndex: 1,
    explanationMy:
      '「本を借りに来ます」 ဟု ဖော်ပြထားသည်။ စာကြည့်တိုက်တွင် စာအုပ်ငှားရန် လာကြခြင်း ဖြစ်သည်။',
  },
];

export const kanji: KanjiItem[] = [
  {
    id: 'n5-k1',
    level: 'N5',
    char: '日',
    onYomi: 'ニチ、ジツ',
    kunYomi: 'ひ、か',
    meaningMy: 'နေ့၊ နေထွက်',
  },
  {
    id: 'n5-k2',
    level: 'N5',
    char: '本',
    onYomi: 'ホン',
    kunYomi: 'もと',
    meaningMy: 'စာအုပ်၊ အမြစ်',
  },
  {
    id: 'n4-k1',
    level: 'N4',
    char: '図',
    onYomi: 'ズ、ト',
    kunYomi: 'え',
    meaningMy: 'ပုံ၊ ပုံသင်္ကေတ',
  },
];

export function filterByLevel<T extends { level: Level }>(items: T[], level: Level): T[] {
  return items.filter((i) => i.level === level);
}
