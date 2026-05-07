export interface Kana {
  hiragana: string;
  katakana: string;
  romaji: string;
  category: 'basic' | 'dakuon' | 'handakuon' | 'youon';
}

// 基本假名 (46个)
const basicKana: Kana[] = [
  // あ行
  { hiragana: 'あ', katakana: 'ア', romaji: 'a', category: 'basic' },
  { hiragana: 'い', katakana: 'イ', romaji: 'i', category: 'basic' },
  { hiragana: 'う', katakana: 'ウ', romaji: 'u', category: 'basic' },
  { hiragana: 'え', katakana: 'エ', romaji: 'e', category: 'basic' },
  { hiragana: 'お', katakana: 'オ', romaji: 'o', category: 'basic' },
  // か行
  { hiragana: 'か', katakana: 'カ', romaji: 'ka', category: 'basic' },
  { hiragana: 'き', katakana: 'キ', romaji: 'ki', category: 'basic' },
  { hiragana: 'く', katakana: 'ク', romaji: 'ku', category: 'basic' },
  { hiragana: 'け', katakana: 'ケ', romaji: 'ke', category: 'basic' },
  { hiragana: 'こ', katakana: 'コ', romaji: 'ko', category: 'basic' },
  // さ行
  { hiragana: 'さ', katakana: 'サ', romaji: 'sa', category: 'basic' },
  { hiragana: 'し', katakana: 'シ', romaji: 'shi', category: 'basic' },
  { hiragana: 'す', katakana: 'ス', romaji: 'su', category: 'basic' },
  { hiragana: 'せ', katakana: 'セ', romaji: 'se', category: 'basic' },
  { hiragana: 'そ', katakana: 'ソ', romaji: 'so', category: 'basic' },
  // た行
  { hiragana: 'た', katakana: 'タ', romaji: 'ta', category: 'basic' },
  { hiragana: 'ち', katakana: 'チ', romaji: 'chi', category: 'basic' },
  { hiragana: 'つ', katakana: 'ツ', romaji: 'tsu', category: 'basic' },
  { hiragana: 'て', katakana: 'テ', romaji: 'te', category: 'basic' },
  { hiragana: 'と', katakana: 'ト', romaji: 'to', category: 'basic' },
  // な行
  { hiragana: 'な', katakana: 'ナ', romaji: 'na', category: 'basic' },
  { hiragana: 'に', katakana: 'ニ', romaji: 'ni', category: 'basic' },
  { hiragana: 'ぬ', katakana: 'ヌ', romaji: 'nu', category: 'basic' },
  { hiragana: 'ね', katakana: 'ネ', romaji: 'ne', category: 'basic' },
  { hiragana: 'の', katakana: 'ノ', romaji: 'no', category: 'basic' },
  // は行
  { hiragana: 'は', katakana: 'ハ', romaji: 'ha', category: 'basic' },
  { hiragana: 'ひ', katakana: 'ヒ', romaji: 'hi', category: 'basic' },
  { hiragana: 'ふ', katakana: 'フ', romaji: 'fu', category: 'basic' },
  { hiragana: 'へ', katakana: 'ヘ', romaji: 'he', category: 'basic' },
  { hiragana: 'ほ', katakana: 'ホ', romaji: 'ho', category: 'basic' },
  // ま行
  { hiragana: 'ま', katakana: 'マ', romaji: 'ma', category: 'basic' },
  { hiragana: 'み', katakana: 'ミ', romaji: 'mi', category: 'basic' },
  { hiragana: 'む', katakana: 'ム', romaji: 'mu', category: 'basic' },
  { hiragana: 'め', katakana: 'メ', romaji: 'me', category: 'basic' },
  { hiragana: 'も', katakana: 'モ', romaji: 'mo', category: 'basic' },
  // や行
  { hiragana: 'や', katakana: 'ヤ', romaji: 'ya', category: 'basic' },
  { hiragana: 'ゆ', katakana: 'ユ', romaji: 'yu', category: 'basic' },
  { hiragana: 'よ', katakana: 'ヨ', romaji: 'yo', category: 'basic' },
  // ら行
  { hiragana: 'ら', katakana: 'ラ', romaji: 'ra', category: 'basic' },
  { hiragana: 'り', katakana: 'リ', romaji: 'ri', category: 'basic' },
  { hiragana: 'る', katakana: 'ル', romaji: 'ru', category: 'basic' },
  { hiragana: 'れ', katakana: 'レ', romaji: 're', category: 'basic' },
  { hiragana: 'ろ', katakana: 'ロ', romaji: 'ro', category: 'basic' },
  // わ行
  { hiragana: 'わ', katakana: 'ワ', romaji: 'wa', category: 'basic' },
  { hiragana: 'を', katakana: 'ヲ', romaji: 'wo', category: 'basic' },
  // ん
  { hiragana: 'ん', katakana: 'ン', romaji: 'n', category: 'basic' },
];

// 浊音 (20个)
const dakuon: Kana[] = [
  // が行
  { hiragana: 'が', katakana: 'ガ', romaji: 'ga', category: 'dakuon' },
  { hiragana: 'ぎ', katakana: 'ギ', romaji: 'gi', category: 'dakuon' },
  { hiragana: 'ぐ', katakana: 'グ', romaji: 'gu', category: 'dakuon' },
  { hiragana: 'げ', katakana: 'ゲ', romaji: 'ge', category: 'dakuon' },
  { hiragana: 'ご', katakana: 'ゴ', romaji: 'go', category: 'dakuon' },
  // ざ行
  { hiragana: 'ざ', katakana: 'ザ', romaji: 'za', category: 'dakuon' },
  { hiragana: 'じ', katakana: 'ジ', romaji: 'ji', category: 'dakuon' },
  { hiragana: 'ず', katakana: 'ズ', romaji: 'zu', category: 'dakuon' },
  { hiragana: 'ぜ', katakana: 'ゼ', romaji: 'ze', category: 'dakuon' },
  { hiragana: 'ぞ', katakana: 'ゾ', romaji: 'zo', category: 'dakuon' },
  // だ行
  { hiragana: 'だ', katakana: 'ダ', romaji: 'da', category: 'dakuon' },
  { hiragana: 'ぢ', katakana: 'ヂ', romaji: 'ji', category: 'dakuon' },
  { hiragana: 'づ', katakana: 'ヅ', romaji: 'zu', category: 'dakuon' },
  { hiragana: 'で', katakana: 'デ', romaji: 'de', category: 'dakuon' },
  { hiragana: 'ど', katakana: 'ド', romaji: 'do', category: 'dakuon' },
  // ば行
  { hiragana: 'ば', katakana: 'バ', romaji: 'ba', category: 'dakuon' },
  { hiragana: 'び', katakana: 'ビ', romaji: 'bi', category: 'dakuon' },
  { hiragana: 'ぶ', katakana: 'ブ', romaji: 'bu', category: 'dakuon' },
  { hiragana: 'べ', katakana: 'ベ', romaji: 'be', category: 'dakuon' },
  { hiragana: 'ぼ', katakana: 'ボ', romaji: 'bo', category: 'dakuon' },
];

// 半浊音 (5个)
const handakuon: Kana[] = [
  // ぱ行
  { hiragana: 'ぱ', katakana: 'パ', romaji: 'pa', category: 'handakuon' },
  { hiragana: 'ぴ', katakana: 'ピ', romaji: 'pi', category: 'handakuon' },
  { hiragana: 'ぷ', katakana: 'プ', romaji: 'pu', category: 'handakuon' },
  { hiragana: 'ぺ', katakana: 'ペ', romaji: 'pe', category: 'handakuon' },
  { hiragana: 'ぽ', katakana: 'ポ', romaji: 'po', category: 'handakuon' },
];

// 拗音 (33个)
const youon: Kana[] = [
  // きゃ行
  { hiragana: 'きゃ', katakana: 'キャ', romaji: 'kya', category: 'youon' },
  { hiragana: 'きゅ', katakana: 'キュ', romaji: 'kyu', category: 'youon' },
  { hiragana: 'きょ', katakana: 'キョ', romaji: 'kyo', category: 'youon' },
  // しゃ行
  { hiragana: 'しゃ', katakana: 'シャ', romaji: 'sha', category: 'youon' },
  { hiragana: 'しゅ', katakana: 'シュ', romaji: 'shu', category: 'youon' },
  { hiragana: 'しょ', katakana: 'ショ', romaji: 'sho', category: 'youon' },
  // ちゃ行
  { hiragana: 'ちゃ', katakana: 'チャ', romaji: 'cha', category: 'youon' },
  { hiragana: 'ちゅ', katakana: 'チュ', romaji: 'chu', category: 'youon' },
  { hiragana: 'ちょ', katakana: 'チョ', romaji: 'cho', category: 'youon' },
  // にゃ行
  { hiragana: 'にゃ', katakana: 'ニャ', romaji: 'nya', category: 'youon' },
  { hiragana: 'にゅ', katakana: 'ニュ', romaji: 'nyu', category: 'youon' },
  { hiragana: 'にょ', katakana: 'ニョ', romaji: 'nyo', category: 'youon' },
  // ひゃ行
  { hiragana: 'ひゃ', katakana: 'ヒャ', romaji: 'hya', category: 'youon' },
  { hiragana: 'ひゅ', katakana: 'ヒュ', romaji: 'hyu', category: 'youon' },
  { hiragana: 'ひょ', katakana: 'ヒョ', romaji: 'hyo', category: 'youon' },
  // みゃ行
  { hiragana: 'みゃ', katakana: 'ミャ', romaji: 'mya', category: 'youon' },
  { hiragana: 'みゅ', katakana: 'ミュ', romaji: 'myu', category: 'youon' },
  { hiragana: 'みょ', katakana: 'ミョ', romaji: 'myo', category: 'youon' },
  // りゃ行
  { hiragana: 'りゃ', katakana: 'リャ', romaji: 'rya', category: 'youon' },
  { hiragana: 'りゅ', katakana: 'リュ', romaji: 'ryu', category: 'youon' },
  { hiragana: 'りょ', katakana: 'リョ', romaji: 'ryo', category: 'youon' },
  // ぎゃ行
  { hiragana: 'ぎゃ', katakana: 'ギャ', romaji: 'gya', category: 'youon' },
  { hiragana: 'ぎゅ', katakana: 'ギュ', romaji: 'gyu', category: 'youon' },
  { hiragana: 'ぎょ', katakana: 'ギョ', romaji: 'gyo', category: 'youon' },
  // じゃ行
  { hiragana: 'じゃ', katakana: 'ジャ', romaji: 'ja', category: 'youon' },
  { hiragana: 'じゅ', katakana: 'ジュ', romaji: 'ju', category: 'youon' },
  { hiragana: 'じょ', katakana: 'ジョ', romaji: 'jo', category: 'youon' },
  // びゃ行
  { hiragana: 'びゃ', katakana: 'ビャ', romaji: 'bya', category: 'youon' },
  { hiragana: 'びゅ', katakana: 'ビュ', romaji: 'byu', category: 'youon' },
  { hiragana: 'びょ', katakana: 'ビョ', romaji: 'byo', category: 'youon' },
  // ぴゃ行
  { hiragana: 'ぴゃ', katakana: 'ピャ', romaji: 'pya', category: 'youon' },
  { hiragana: 'ぴゅ', katakana: 'ピュ', romaji: 'pyu', category: 'youon' },
  { hiragana: 'ぴょ', katakana: 'ピョ', romaji: 'pyo', category: 'youon' },
];

// 所有假名
export const allKana: Kana[] = [...basicKana, ...dakuon, ...handakuon, ...youon];

// 按类型获取假名
export const getKanaByCategory = (category: Kana['category']): Kana[] => {
  return allKana.filter(k => k.category === category);
};