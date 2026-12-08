export const site = {
  name: 'ゼーントレーディング合同会社',
  englishName: 'ZAIN TRADING',
  representative: 'トスィーフ',
  phone: '080-9489-1664',
  phoneHref: 'tel:08094891664',
  postalCode: '340-0052',
  address: '埼玉県草加市金明町竹林コテージ第5迎賓ゲスト館 226',
  access: '新田駅から徒歩6分',
  yardAddress: '千葉県野田市東金野井1405-10',
  hours: '平日 9:00〜18:00',
  line: 'https://line.me/ti/p/keXESPaRvd',
  instagram: 'https://www.instagram.com/zaintradingjapan/',
  tiktok: 'https://vt.tiktok.com/ZSsQFPJbC/',
  title: 'ゼーントレーディング合同会社｜車の買取・販売・全国対応',
  description: '車を買いたい方も、売りたい方も。ゼーントレーディング合同会社は全国からのご相談に対応。幅広い取扱品目について、LINEやお電話で気軽にご相談いただけます。埼玉県草加市の本社、千葉県野田市のヤードをご案内します。',
};

export const mapLink = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

export const navigation = [
  { href: '#service', label: '買取・販売' },
  { href: '#reasons', label: '選ばれる理由' },
  { href: '#flow', label: 'ご相談の流れ' },
  { href: '#company', label: '会社概要' },
  { href: '#access', label: 'アクセス' },
];

export const reasons = [
  { number: '01', title: '全国どこからでも。', text: 'お住まいの地域を問わず、全国からのご相談を受け付けています。まずはご希望やお車のことをお聞かせください。' },
  { number: '02', title: '幅広い品目を、ひとつの窓口で。', text: '普段使いの乗用車から、仕事で使うトラック・商用車まで。お探しのもの、売りたいものを気軽にご相談ください。' },
  { number: '03', title: '相談のはじまりは、LINEから。', text: '「まだ決まっていないけれど大丈夫？」という方も。写真やメッセージを送りながら、ご自身のペースで相談できます。' },
];

export const purchaseSteps = [
  { title: 'ご希望をお聞かせください', text: '車種・ご予算・使い方など、分かる範囲でLINEまたはお電話からご連絡ください。' },
  { title: '条件・車両のご相談', text: 'ご希望を伺い、車両やお取引の条件についてご案内します。' },
  { title: 'お手続き・お引き渡しのご案内', text: '内容をご確認いただき、必要なお手続きやお引き渡し方法をご案内します。' },
];

export const saleSteps = [
  { title: 'お車の情報をお送りください', text: '車種・年式・走行距離・状態などをお知らせください。写真もあると相談がスムーズです。' },
  { title: '状態・お取引条件の確認', text: 'お車の情報や状態を確認し、お取引に向けた条件をご相談します。' },
  { title: 'お手続き・お引き取りのご案内', text: '内容をご確認いただいたうえで、必要書類やお引き取り方法をご案内します。' },
];

export const faqs = [
  { question: '遠方からでも相談できますか？', answer: 'はい。全国からのご相談を受け付けています。お住まいの地域とご希望をLINEまたはお電話でお知らせください。お取引や輸送の方法は、内容に合わせてご案内します。' },
  { question: '買いたい車がまだ決まっていなくても大丈夫ですか？', answer: 'はい。ご予算や普段の使い方など、分かることからお聞かせください。車種が決まっていない段階でも気軽にご相談いただけます。' },
  { question: '車を売りたいとき、何を伝えればよいですか？', answer: '車種・年式・走行距離・お車の状態・お住まいの地域を、分かる範囲でお知らせください。車両の写真をLINEでお送りいただくと、より具体的にお話しできます。' },
  { question: 'トラックや商用車についても相談できますか？', answer: 'はい。乗用車に加え、トラックや商用車など幅広い品目についてご相談いただけます。種類や状態によってご案内が異なりますので、まずは詳細をお知らせください。' },
  { question: 'ヤードへ行きたい場合はどうすればよいですか？', answer: '野田ヤードへのご来訪をご希望の場合は、事前にLINEまたはお電話でお問い合わせください。ご相談内容とご希望日時を伺い、ご案内します。' },
];
