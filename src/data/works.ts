// ポートフォリオに載せる作品のデータ。
// 内容は各リポジトリの README と、制作時の資料（portfolio/*.md）から書き起こしている。
// 画像は public/works/<slug>/ に置く。画像がない作品は cover（絵文字と色）で代わりの絵を出す。

export type Screenshot = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type Work = {
  slug: string;
  title: string;
  /** 一覧のカードに出す 1 行の説明 */
  catchphrase: string;
  /** 詳細ページ冒頭の説明 */
  summary: string;
  /** 練習・課題で作ったものなど、読み手に最初に伝えるべき注記 */
  notice?: string;
  problem: string;
  features: string[];
  highlights: { title: string; body: string }[];
  tech: string[];
  role?: string;
  facts?: { label: string; value: string }[];
  repoUrl?: string;
  siteUrl?: string;
  siteNote?: string;
  tags: string[];
  cover: { emoji: string; from: string; to: string };
  screenshots: Screenshot[];
};

export const works: Work[] = [
  {
    slug: "line-bot-salon",
    title: "美容室の LINE 自動返信 bot",
    catchphrase: "よくある質問に LINE で自動返信。答えられない質問はオーナーに通知。",
    summary:
      "美容室のオーナーが施術の合間に対応していた LINE の問い合わせのうち、よくある 5 つの質問に自動で答える bot です。月額 0 円で動き、料金や営業時間はオーナーがスマホで表を直すだけで変えられます。",
    notice:
      "サンプルとして制作しました。実在のお店・お客様はいません。",
    problem:
      "施術の合間に、1 日 10〜15 件（想定）の問い合わせに手作業で返信している。営業時間外も返事を期待され、同じ質問（営業時間・料金・予約・駐車場など）がくり返し届く。",
    features: [
      "よくある 5 つの質問に自動で返信（メッセージに含まれる言葉で判定）",
      "トーク画面下の 4 つのボタン（営業時間／メニュー・料金／予約方法／アクセス・駐車場）",
      "答えられない質問はオーナーの LINE に通知し、お客さまには「スタッフからご返信します」と返す",
      "返信の文はスプレッドシートで管理。オーナーがスマホで直すと、すぐ反映",
      "すべての問い合わせを記録し、答えられなかった質問を見直せる",
    ],
    highlights: [
      {
        title: "月額 0 円の構成",
        body: "サーバーを借りず、Google Apps Script とスプレッドシートで構成。自動返信は LINE の無料の返信機能だけを使い、月の送信数を消費しないようにしました。",
      },
      {
        title: "言い回しのゆれに強い判定",
        body: "全角／半角、カタカナ／ひらがなの違いを吸収。複数の質問に当たったときは長い言葉を優先し、「パーマとカラーの料金は？」に正しい答えを返します。",
      },
      {
        title: "本番で事故を起こさない手順",
        body: "ボタンメニューは、まずテスト用の 1 人にだけ表示し、確認してから友だち全員に公開する仕組みにしました。",
      },
      {
        title: "提案から運用まで一式",
        body: "提案書・WBS・見積もり・構成図に加え、専門用語を使わずスマホで読める運用マニュアル（画面キャプチャ 14 枚）を作成しました。",
      },
    ],
    tech: ["LINE Messaging API", "リッチメニュー", "Google Apps Script", "Google スプレッドシート"],
    role: "提案書・見積もり／設計／開発／テスト／運用マニュアル",
    facts: [
      { label: "返信までの時間", value: "約 2 秒（実測）" },
      { label: "月額費用", value: "0 円（自動返信のみ）" },
    ],
    tags: ["LINE", "業務効率化", "提案〜納品"],
    cover: { emoji: "💬", from: "#06C755", to: "#7DDBA3" },
    screenshots: [
      { src: "/works/line-bot/richmenu.png", alt: "4 つのボタンが並んだリッチメニュー", width: 2500, height: 843, caption: "トーク画面下のボタンメニュー（自作）" },
      { src: "/works/line-bot/notification.png", alt: "答えられなかった質問のオーナー向け通知", width: 868, height: 249, caption: "オーナーに届く通知" },
      { src: "/works/line-bot/faq-sheet.jpg", alt: "質問と回答を管理するスプレッドシート", width: 868, height: 1887, caption: "オーナーがスマホで直せる回答の表" },
    ],
  },
  {
    slug: "blog-autopost",
    title: "ブログ記事の下書き自動作成",
    catchphrase: "キーワードを入れるだけで、AI が記事の下書きを作り WordPress に保存。",
    summary:
      "SEO 対策のブログ記事づくりに 1 本 3 時間かけていた会社向けの仕組みです。スプレッドシートにキーワードを入れてチェックを付けると、AI がタイトル案と 2,000〜3,000 字の下書きを作り、WordPress に「下書き」として保存します。公開は担当者が確認してから行います。",
    notice:
      "サンプルとして制作しました。実在のお客様・WordPress サイトはありません（WordPress への保存は、本物と同じ応答をする仮のサーバーで確認しています）。",
    problem:
      "SEO 対策のブログを週 3 本、ネタ出しから執筆まで 1 本 3 時間（週 9 時間）かけている。キーワードはスプレッドシートで管理しているが、記事にする作業はすべて手作業。",
    features: [
      "キーワードから、切り口の違うタイトルを 5 案作成",
      "選んだタイトルで、導入 → 見出し 3 つ → まとめの下書きと、検索結果に出る説明文（120 字以内）を作成",
      "WordPress の REST API で「下書き」として保存し、状態・下書きの URL をシートに書き込む",
      "文字数・トーン・使わない表現・お手本の記事を、シートから変更できる",
      "うまくいかないときは、理由を日本語でシートに表示",
    ],
    highlights: [
      {
        title: "記事の質はテストで決める",
        body: "記事を 5 本作って確かめました。安いモデルでは字数が半分ほどで、お手本と同じ内容や根拠のない事例が出たため、原因を切り分け、モデルを変えて要件を満たしました。費用は 1 本約 7 円です。",
      },
      {
        title: "自動では公開しない安全な設計",
        body: "AI の誤りがそのまま公開されないよう、保存は下書きまで。WordPress には下書きしか作れない「寄稿者」の専用ユーザーで接続し、鍵が漏れても記事を公開されないようにしました。",
      },
      {
        title: "サイトが無くても確かめられる",
        body: "本物と同じ応答をする仮の WordPress を用意し、送信の中身と、パスワード違い・権限不足などのエラー 6 通りを確かめました。",
      },
      {
        title: "提案から納品資料まで一式",
        body: "提案書・要件定義書・WBS・構成図・テスト報告書に加え、API キー設定手順書・画面写真つきの使い方マニュアル・トラブルシューティングの 3 点を作成しました。",
      },
    ],
    tech: ["Google Apps Script", "Google スプレッドシート", "OpenAI API", "WordPress REST API", "Node.js（テスト）"],
    role: "要件定義・提案書・見積もり／設計／開発／テスト／納品資料",
    facts: [
      { label: "記事 1 本の費用", value: "約 7 円（月 13 本で約 100 円・試算）" },
      { label: "作成にかかる時間", value: "タイトル案 約 30 秒・本文 1〜2 分" },
    ],
    repoUrl: "https://github.com/kotori-code/blog-draft-autopost",
    tags: ["AI", "業務効率化", "提案〜納品"],
    cover: { emoji: "📝", from: "#2271B1", to: "#8EC5EA" },
    screenshots: [
      { src: "/works/blog-autopost/architecture.png", alt: "スプレッドシート・Apps Script・OpenAI・WordPress のつながりを示した構成図", width: 1800, height: 1130, caption: "構成図" },
      { src: "/works/blog-autopost/titles.png", alt: "キーワードから作られたタイトル 5 案と、採用する案の番号", width: 669, height: 232, caption: "キーワードから作ったタイトル 5 案" },
      { src: "/works/blog-autopost/created.png", alt: "作成済のステータス・タイトル・WordPress の URL・説明文が入った行", width: 878, height: 202, caption: "下書きの保存後に入る URL と説明文" },
      { src: "/works/blog-autopost/settings.png", alt: "文字数・読者・トーンなどを変えられる設定シート", width: 950, height: 368, caption: "書き方を変えられる設定シート" },
    ],
  },
  {
    slug: "doc-search-ai",
    title: "社内文書検索 AI",
    catchphrase: "社内のマニュアル・規程に、AI がチャットで出典付きで答える。",
    summary:
      "マニュアルや規程があちこちに散らばり、新入社員が毎回先輩に聞いていた会社向けのチャットです。社内の PDF を AI に読み込ませ、質問すると文書の内容だけをもとに答えます。答えには文書名・ページと元の PDF へのリンク（出典）が付き、文書にないことは推測せず「見つかりませんでした」と返します。",
    notice:
      "サンプルとして制作しました。実在のお客様はいません（文書も架空の会社のものです）。",
    problem:
      "マニュアル・規程が PDF・Word・Confluence に約 650 件散らばっている。新入社員は探し方が分からずそのたびに先輩に聞き、先輩も同じ質問に何度も答えている。社外に情報が漏れるのは絶対に避けたい。",
    features: [
      "チャットで質問すると、社内文書をもとに日本語で回答",
      "回答の根拠（文書名・ページ）を表示し、元の PDF の該当ページを開ける",
      "文書に答えがないときは、推測せず「見つかりませんでした」と返す",
      "PDF から文字を取り出し、短く区切って検索用のデータを作成",
      "会社のメールアドレスの人だけが使えるログイン",
      "管理画面で、質問の記録の確認と、PDF の追加・更新・削除",
    ],
    highlights: [
      {
        title: "精度を数字で確かめる",
        body: "「80% 以上で正確に」という要望を、評価用の 50 問で「回答と出典の両方が正しい」ものを数える基準にしました。間違えた質問の原因を一つずつ切り分けて調整し、50 問中 48 問（96%）で合格しました。",
      },
      {
        title: "推測で答えない AI",
        body: "意味の近い文章を 5 件探し、AI にはその文章だけを渡して答えさせます。文書にないことは答えないように指示し、もっともらしい作り話が社内に広まるのを防ぎます。",
      },
      {
        title: "情報を社外に出さない構成",
        body: "文書と質問の記録は Supabase の東京リージョンに置き、画面と処理も東京で動かします。AI は入力内容が学習に使われないサービスを使い、本番ではお客様の AWS（Amazon Bedrock・東京）に替える構成で提案しました。",
      },
      {
        title: "提案から引き継ぎ資料まで一式",
        body: "要件定義書・提案書・WBS・構成図に加え、管理者マニュアル・社員向けの利用ガイド・技術の引き継ぎ資料（API 仕様・データベース設計）と、Phase 2 の提案書（機能ごとの料金表）を作成しました。",
      },
    ],
    tech: ["Next.js 16", "TypeScript", "Supabase（PostgreSQL・pgvector・Storage）", "OpenAI API", "Vercel", "Vitest"],
    role: "要件定義・提案書・見積もり／設計／開発／テスト（精度の評価）／納品資料／次の段階の提案",
    facts: [
      { label: "精度", value: "評価用 50 問中 48 問（96%）／目標 80%" },
      { label: "対象の文書", value: "PDF（Word・Confluence は Phase 2 で提案）" },
    ],
    tags: ["AI", "業務効率化", "提案〜納品"],
    cover: { emoji: "📚", from: "#4F46E5", to: "#A5B4FC" },
    screenshots: [
      { src: "/works/doc-search-ai/chat.png", alt: "質問への回答と出典（文書名・ページ・元の PDF へのリンク）、文書にない質問への「見つかりませんでした」の返答が並んだチャット画面", width: 622, height: 612, caption: "チャット画面（出典付きの回答と、文書にないときの返答）" },
      { src: "/works/doc-search-ai/architecture.png", alt: "社員の質問が画面とサーバーを通り、文書の保管庫で近い文章を探して AI が答える流れを示した構成図", width: 1520, height: 904, caption: "構成図（質問の流れと、文書が入る流れ）" },
    ],
  },
  {
    slug: "ec-cs-chatbot",
    title: "EC サイトの問い合わせチャット（AI ＋ 有人対応）",
    catchphrase: "よくある質問は AI が即答し、それ以外はオペレーターがその場で返信する。",
    summary:
      "Shopify のお店の問い合わせを、フォームからチャットに置き換えるシステムです。返品・送料などのよくある質問は AI が FAQ だけをもとに数秒で答え、FAQ にない質問・手続きが必要な問い合わせ・クレームはオペレーターに引き継ぎます。オペレーターは管理画面からその場で返信でき、お客さまの画面にすぐ表示されます。",
    notice:
      "サンプルとして制作しました。実在のお店・お客様はいません。",
    problem:
      "月 約 500 件の問い合わせを問い合わせフォームだけで受けていて、返信まで 1〜2 日かかる。返事を待つ間にお客さまが離れてしまう。オペレーターは 2 名で、すべてにすぐ返事をするのは難しい。",
    features: [
      "Shopify のサイトにタグを 1 行貼るだけで、右下にチャットの開閉ボタンを表示（スマホは全画面）",
      "よくある質問に、AI が FAQ だけをもとに回答。FAQ にないことは推測せず、オペレーターに引き継ぐ",
      "引き継ぐときはメールアドレスを聞き、営業時間外は「翌営業日にメールでご連絡します」と案内",
      "管理画面で、問い合わせの一覧（未対応が上）・会話を開いてその場で返信・対応済み",
      "お客さまの質問は管理画面に、オペレーターの返信はチャット画面に、すぐ表示（リアルタイム）",
      "ブランドカラー・ロゴ・店名を 1 か所で変えられる。ページを移動しても会話の続きから話せる",
    ],
    highlights: [
      {
        title: "AI と人で分担する",
        body: "AI には「FAQ に書いてあることだけ答え、根拠の FAQ 番号を返す」ように指示し、根拠のない答えは使わずに人へ回します。返品など手続きが必要な問い合わせは、FAQ の条件を案内したうえで人にも回し、お客さまに同じことを二度書かせないようにしました。",
      },
      {
        title: "会話はオペレーターと本人しか読めない",
        body: "会話の記録は Supabase の東京リージョンに保存し、データベースの行ごとに読める人を決める設定（RLS）で、オペレーターと本人以外は読めないようにしました。お客さまは会員登録なしで使え、自分の会話だけを読めます。読める人・書ける人の 20 項目を、本物のデータベースで確かめました。",
      },
      {
        title: "テストで期待どおりかを毎回確かめる",
        body: "お客様から渡された「テスト用の会話 8 件と期待される動き」を、コマンド 1 つで流して確かめられるようにしました。小さな部品を作っては組み合わせる 4 回の節目ごとに流し、8 件すべて期待どおりになることを確認しました。",
      },
      {
        title: "利用料が増えすぎない作り",
        body: "1 人あたりの送信回数と、1 日に AI を呼ぶ回数に上限を付けました。上限を超えたときは AI を呼ばずにオペレーターに回すので、お客さまへの返事は止まりません。",
      },
    ],
    tech: ["Next.js 16", "TypeScript", "Supabase（PostgreSQL・Auth・Realtime）", "OpenAI API（本番は Claude API を想定）", "Vercel", "Vitest"],
    role: "要件定義・提案書・見積もり／設計／開発／テスト（セキュリティの確認を含む）／納品資料／次の段階の提案",
    tags: ["AI", "EC", "提案〜納品"],
    cover: { emoji: "💬", from: "#1F6F5C", to: "#86C5B4" },
    screenshots: [
      { src: "/works/ec-cs-chatbot/chat-answer.png", alt: "お店の画面の右下に開いたチャットで、送料の質問に AI が FAQ をもとに答え、壊れた商品の問い合わせにおわびと交換の条件を案内している画面", width: 364, height: 660, caption: "チャット画面（よくある質問に AI が回答）" },
      { src: "/works/ec-cs-chatbot/chat-handoff.png", alt: "お客さまが担当者との会話を希望し、AI が交換の条件を案内したうえで、営業時間外のため翌営業日にメールで連絡すると案内し、担当者に引き継いだ画面", width: 364, height: 660, caption: "担当者への引き継ぎ（時間外は翌営業日にメールで連絡）" },
      { src: "/works/ec-cs-chatbot/admin.png", alt: "管理画面の会話の一覧。未対応の問い合わせが上に並び、人に回した理由・時刻・メールアドレスの有無・最後のメッセージと、「開いて返信」「対応済みにする」のボタンが表示されている", width: 1550, height: 600, caption: "管理画面（未対応が上。開いてその場で返信）" },
      { src: "/works/ec-cs-chatbot/architecture.png", alt: "お客さまの質問がチャット画面から AI 応答の処理に渡り、Claude API が FAQ をもとに答え、答えられないものは Supabase を通じて管理画面のオペレーターに届き、返信がチャット画面にすぐ表示される流れを示した構成図", width: 1520, height: 880, caption: "構成図（AI が答える流れと、オペレーターに引き継ぐ流れ）" },
    ],
  },
  {
    slug: "realestate-inquiry",
    title: "不動産会社の問い合わせの集約と AI 振り分け",
    catchphrase: "メールと LINE の問い合わせを Slack に集め、AI が振り分け。クレームは責任者の LINE にすぐ通知。",
    summary:
      "メールと LINE に届く物件の問い合わせを Slack の 1 か所に集め、AI が「賃貸 / 売買 / 内見希望 / クレーム」に振り分けて、それぞれのチャンネルに投稿する仕組みです。クレームと判断したものは、営業部長の LINE にもすぐ知らせます。画面もデータベースも持たない、小さく月額の安い構成にしました。",
    notice:
      "サンプルとして制作しました。実在の不動産会社・お客様はいません。",
    problem:
      "物件の問い合わせがメール・LINE・電話の 3 か所に分かれて届き、管理が大変。特に営業時間外に届いた LINE を見落としていて、クレームに気づくのも遅れる。",
    features: [
      "Gmail に届いたメールを、届いてすぐに Slack に送る（日本語の古い文字コードのメールや添付ファイルにも対応）",
      "LINE 公式アカウントに届いたメッセージを、届いてすぐに Slack に送る（画像は「画像が送られました」と知らせる）",
      "AI が「賃貸 / 売買 / 内見希望 / クレーム / その他」に振り分け、カテゴリごとのチャンネルに投稿",
      "クレームは、営業部長の LINE に本文の冒頭と Slack の投稿へのリンクを通知",
      "AI や Slack がうまく動かなかったときは「振り分け失敗」チャンネルに本文を送り、問い合わせを消さない",
      "止まっている間に届いたメールは、復旧したあと自動で送り直す",
    ],
    highlights: [
      {
        title: "サーバーを持たない、月額の小さい構成",
        body: "問い合わせが来たときだけ動く形（Vercel）にし、データベースも持たないので、月額はサーバーと AI の利用料で数千円の見込みです。メールは Gmail の「届いたら知らせる」仕組み（Google Cloud Pub/Sub）で受け取るので、数分おきに見に行く必要がなく、すぐに届きます。",
      },
      {
        title: "クレームを見逃さない振り分け",
        body: "AI の答えを決めたカテゴリのどれかに固定し、迷ったときはクレーム寄りに判断するよう指示しました。「緊急ではありません」のような言葉に引っぱられないようにもしています。試験用の問い合わせをまとめて流して採点する仕組みを作り、クレームの見逃しがないことを確かめました。",
      },
      {
        title: "本物の Slack・LINE・Gmail で確かめた",
        body: "偽のサーバーにつないだ通しのテストに加えて、実際の Slack・LINE 公式アカウント・Gmail につないで試しました。メールで送ったクレームは 1 分以内に LINE に届きました。このとき見つかった「通知に Slack へのリンクが付かない」不具合も、その場で直しました。",
      },
      {
        title: "偽物の問い合わせを受け付けない",
        body: "LINE からの知らせは署名を、Gmail からの知らせは Google が付ける印（ID トークン）を確かめ、本物でなければ捨てます。お客さまの問い合わせの本文は、プログラムの記録（ログ）に残しません。",
      },
    ],
    tech: ["Next.js 16", "TypeScript", "Gmail API ＋ Google Cloud Pub/Sub", "LINE Messaging API", "Slack API", "OpenAI API", "Vercel（Cron）", "Vitest"],
    role: "要件定義・提案書・見積もり／設計／開発／テスト（本物の Slack・LINE・Gmail でのテストを含む）／納品資料（運用マニュアル・技術ドキュメント）／次の段階の提案",
    tags: ["AI", "LINE", "提案〜納品"],
    cover: { emoji: "🏠", from: "#1F4E79", to: "#86B5D9" },
    screenshots: [
      { src: "/works/realestate-inquiry/slack-complaint.png", alt: "Slack のクレームのチャンネルに、「【クレーム】メールで問い合わせが届きました」として、送り主・届いた日時・件名・本文が投稿された画面", width: 950, height: 385, caption: "クレームのチャンネルへの投稿（送り主は仮の名前に置き換えています）" },
      { src: "/works/realestate-inquiry/line-notice.png", alt: "営業部長の LINE に、クレームの送り主・本文の冒頭・Slack の投稿へのリンクが届いた画面のイメージ", width: 760, height: 564, caption: "営業部長の LINE に届く通知（画面のイメージ）" },
      { src: "/works/realestate-inquiry/slack-rent.png", alt: "Slack の賃貸のチャンネルに、件名のないメールの問い合わせが「【賃貸】」として投稿された画面", width: 950, height: 340, caption: "賃貸のチャンネルへの投稿（件名がなくても本文から振り分け）" },
      { src: "/works/realestate-inquiry/architecture.png", alt: "メールと LINE の問い合わせが受付口に届き、AI で分類され、Slack のカテゴリ別のチャンネルに投稿され、クレームだけ営業部長の LINE に通知される流れと、次の段階で足すものを示した構成図", width: 1920, height: 1160, caption: "構成図（実線が今回作ったもの、点線が次の段階で足すもの）" },
    ],
  },
  {
    slug: "knowledge-search-ai",
    title: "過去の提案書・報告書を Slack で探せる AI",
    catchphrase: "Slack で聞くと、自分が見てよい文書だけから探して、出典付きで要約。答えは本人への DM に。",
    summary:
      "社内に何千件もたまった提案書・報告書（PDF・Word）から、Slack で質問するだけで関連する文書を探し、AI が要約して答える仕組みです。部署ごとに見てよい文書が違うため、質問した人が見てよい文書だけを検索にも要約にも使い、答えは本人への DM だけで返します。文書は SharePoint から毎月自動で取り込みます。",
    notice:
      "サンプルとして制作しました。実在の会社・お客様はいません。",
    problem:
      "過去の提案書や報告書が色々な場所にたまり、必要な情報を探すのに毎回 30 分以上かかる。部署ごとに見てよい文書が違うので、誰でも全部を探せる仕組みにはできない。",
    features: [
      "Slack の bot に、メンションか DM で質問すると、すぐ「探しています」と出て、答えに書き換わる",
      "質問した人の部署を確かめ、その人が見てよい文書の中から、意味の近い文書を探す",
      "AI が文書を読んで要約し、出典（文書名・見出し）を付ける。文書に書かれていないことは答えない",
      "答えが見つからないときは、推測で答えずに「見つかりませんでした」と返す",
      "答えは本人への DM だけ。チャンネルで聞かれたときも、チャンネルには「DM でお答えしました」とだけ返す",
      "SharePoint の新しい PDF・Word を毎月自動で取り込み、急ぎの文書はその場で取り込める",
    ],
    highlights: [
      {
        title: "見てよい文書だけを、データベースの中で絞る",
        body: "部署の絞り込みを、プログラムの条件ではなくデータベースの検索の中で行う作りにしました。書き忘れで他の部署の文書が混ざることがありません。答えをチャンネルではなく本人への DM で返すのも、部署の外の人に要約が見えないようにするためです。",
      },
      {
        title: "社外秘の文書を、許可されていない AI に送らない",
        body: "お客様の情報システムの担当者が許可した AI（Claude）に合わせて、本番は Amazon Bedrock（東京）で要約と検索用のデータを作る構成にしました。開発中は架空のサンプル文書だけで試し、設定 1 つで本番の AI に切り替えられるようにしています。",
      },
      {
        title: "数字と中身の両方で確かめる",
        body: "お客様のテスト質問を自動で採点する仕組みを作り、正しい文書を見つけたかだけでなく、要約に正しい答えが入っているか、答えのない質問で作り話をしないか、他の部署の文書が見えないかまで確かめました。お客様が使う場面は、Claude Code に何度も繰り返し試させています。",
      },
      {
        title: "本物の Slack で確かめた",
        body: "テスト用の Slack ワークスペースにアプリを入れ、公開先（Vercel）につないで、DM での答え・見つからないとき・チャンネルでのメンションを確かめました。公開先にはログインの保護をかけ、Slack からの呼び出しだけを通しています。",
      },
    ],
    tech: ["Next.js 16", "TypeScript", "Supabase（PostgreSQL ＋ pgvector）", "Slack API", "Microsoft Graph（SharePoint）", "OpenAI API", "Amazon Bedrock（Claude）", "Vercel（Cron）", "Vitest", "Claude Code（Headless モードのテスト）"],
    role: "要件定義・提案書・見積もり／設計／開発／テスト（本物の Slack でのテストを含む）／納品資料（運用マニュアル・技術ドキュメント・開発環境構築マニュアル）",
    tags: ["AI", "Slack", "提案〜納品"],
    cover: { emoji: "🔎", from: "#1F6F5C", to: "#8FCBB5" },
    screenshots: [
      { src: "/works/knowledge-search-ai/architecture.png", alt: "社員が Slack で質問し、プログラムが文書の保管庫で見てよい文書だけを探して AI に要約を頼み、DM で答える流れと、SharePoint から月に 1 回取り込む流れ、次の段階で足すものを示した構成図", width: 2000, height: 1200, caption: "構成図（下の点線は次の段階で足すもの）" },
      { src: "/works/knowledge-search-ai/slack-answer.png", alt: "Slack の DM に、キャリア成長に関する提言の要約が 3 行の箇条書きで届き、その下に出典として報告書の名前と見出しが出ている画面", width: 1110, height: 186, caption: "DM に届いた答え（📄 の行が出典）" },
      { src: "/works/knowledge-search-ai/slack-thread-dm.png", alt: "チャンネルで bot にメンションして質問すると、スレッドには「DM でお答えしました」とだけ返事がある画面", width: 1110, height: 225, caption: "チャンネルで聞かれても、答えは本人への DM に" },
      { src: "/works/knowledge-search-ai/slack-notfound-dm.png", alt: "人事部の社員が IT 部の報告書の内容を聞くと、「見つかりませんでした（あなたが見てよい文書の中から探しました）」と返る画面", width: 945, height: 188, caption: "見てよい文書に答えがないときは「見つかりませんでした」" },
    ],
  },
  {
    slug: "kintone-photo-studio",
    title: "フォトスタジオの予約・問い合わせ管理（kintone）",
    catchphrase: "kintone の予約を Google カレンダーへ自動で転記。空き候補の提案と、問い合わせの回答案 AI も。",
    summary:
      "kintone で予約と問い合わせを管理しているフォトスタジオ向けに、3 つの仕組みを足しました。予約を登録・変更・キャンセルすると Google カレンダーの予定が自動で入る・直る・消えます。予約の画面のボタンを押すと、スタッフ・支度部屋・スタジオがそろう時間の候補が出ます。問い合わせは、kintone にある「よくある質問・料金」の資料だけをもとに、AI が回答案と確信度を出します。",
    notice:
      "サンプルとして制作しました。実在のフォトスタジオ・お客様はいません。kintone はサイボウズ株式会社の登録商標です。",
    problem:
      "予約は kintone で管理しているのに、Google カレンダーにも手で入力し直している。空きの確認は、スタッフの出勤・支度部屋・スタジオを頭の中で突き合わせていて時間がかかる。料金やキャンセルの問い合わせには、毎回資料を探して答えている。",
    features: [
      "予約の登録・変更・キャンセルを、Google カレンダーの予定に自動で反映（仮予約は「（仮）」付き）",
      "予約の画面の「空き候補を出す」ボタンで、撮影できる時間帯と、スタッフ・支度部屋・スタジオの割り当て案を表示",
      "候補が 0 件のときは「着付けのスタッフが入れません」など、理由を表示",
      "問い合わせを貼って「回答案を作る」を押すと、AI が資料だけをもとに回答案と根拠の資料を表示",
      "回答案には確信度（● 高・▲ 中・✕ 低）を付け、資料にないことは推測せず「資料にない・要確認」と返す",
      "料金・プラン・スタッフ・よくある質問は、スタッフが kintone の画面で直せる",
    ],
    highlights: [
      {
        title: "二重入力をなくす、取りこぼさない転記",
        body: "kintone の Webhook で予約の変化を受け取り、Google Apps Script がカレンダーに書き写します。届いた内容をそのまま信じず、kintone からレコードを読み直してから反映するので、偽の通知や古い内容で予定が書き換わりません。",
      },
      {
        title: "スタッフ・部屋・スタジオがそろう時間を探す",
        body: "スタッフの出勤は Google カレンダーの終日の予定、プランごとの所要時間・必要なスタッフ・土日祝の受付は kintone の表から読み、支度部屋 4 つ・スタジオ 2 つの空きと突き合わせて候補を出します。確定と登録は人が行い、ボタンは入力欄を埋めるところまでにしました。",
      },
      {
        title: "推測で答えない回答案 AI",
        body: "AI には kintone の資料だけを渡し、資料に直接の答えがないときは必ず確信度「低」にして「資料にない」と返すように指示しました。確信度は色だけでなく記号と文字でも示し、お客様には自動で送らず、スタッフが確かめてから送ります。",
      },
      {
        title: "本物の kintone・カレンダー・AI で通して確かめた",
        body: "部品ごとのテスト 85 件に加えて、予約の登録から日程の変更・キャンセル・満室の日・料金の差し替えまで 8 つの場面を、本物の kintone・Google カレンダー・AI につないで流し、すべて期待どおりに動くことを確かめました。テストは Claude Code に自動で実行させています。",
      },
    ],
    tech: ["kintone（REST API・JavaScript カスタマイズ・Webhook）", "Google Apps Script", "Google カレンダー", "OpenAI API", "Node.js（テスト）", "Claude Code（Headless モードのテスト）"],
    role: "要件定義／設計／開発／テスト（本物の kintone・Google カレンダー・AI での通しのテストを含む）／運用マニュアル",
    facts: [
      { label: "通しのテスト", value: "8 つの場面すべて合格（AI の場面は 3 回ずつ）" },
      { label: "回答案 AI の確認", value: "15 問すべて、確信度と根拠の資料が期待どおり" },
    ],
    tags: ["kintone", "AI", "業務効率化"],
    cover: { emoji: "📷", from: "#1D6FA5", to: "#8CC4E8" },
    screenshots: [
      { src: "/works/kintone-photo-studio/architecture.png", alt: "kintone の予約アプリの変化を GAS が受け取り Google カレンダーに書き写す流れ、予約画面のボタンから GAS が空き候補を探す流れ、問い合わせから AI が資料だけを見て回答案を作る流れを示した構成図", width: 2000, height: 1250, caption: "構成図（赤い枠が作ったしくみ）" },
    ],
  },
  {
    slug: "pickup",
    title: "送迎当番",
    catchphrase: "保育園・習い事の「今日は誰が送る？」を、家族で 1 つの画面に。",
    summary:
      "子どもを保育園や習い事に送る担当を、家族で共有する Web アプリです。パパ／ママのボタンを押すだけで決まり、変わったら家族のスマホに通知が届きます。毎週日曜の夜には、来週の予定を LINE のグループへ自動で送ります。",
    problem:
      "「明日どっちが送る？」を毎回 LINE でやり取りしていて、決まった内容が流れてしまう。行先や持ち物のメモも散らばる。",
    features: [
      "日ごとの送る人（パパ／ママ）をボタン 1 つで決める",
      "曜日ごとの「いつもの行先」を自動で入力。日ごとに書き換えも可能",
      "日ごとのメモ（メモがある日は一覧に印）",
      "ほかの家族が変更すると、スマホにプッシュ通知",
      "毎週日曜の夜、来週 1 週間分を LINE のグループへ自動配信",
    ],
    highlights: [
      {
        title: "通知と定期配信",
        body: "Web Push（PWA・iPhone 対応）で変更を家族に通知。Vercel Cron で毎週の予定を LINE に自動配信します。届かなくなった端末は自動で整理します。",
      },
      {
        title: "アカウント不要の安全なログイン",
        body: "家族で決めた合言葉 1 つで使えるようにし、署名付きの Cookie ですべてのページを保護しました。",
      },
      {
        title: "データはサーバーからだけ",
        body: "データベースはサーバーからだけ読み書きし、ブラウザ用の鍵では読めない設定にしています。",
      },
      {
        title: "日本時間で正しく動く",
        body: "サーバーは世界標準時で動くため、「今日」や週の切り替えを日本時間で計算しています。",
      },
    ],
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Supabase", "LINE Messaging API", "Web Push / PWA", "Vercel Cron", "Vitest"],
    repoUrl: "https://github.com/kotori-code/pickup-next",
    tags: ["LINE", "家族向け", "通知"],
    cover: { emoji: "🚸", from: "#F59E0B", to: "#FCD34D" },
    screenshots: [
      { src: "/works/pickup/home.png", alt: "1 週間の送る人の一覧", width: 780, height: 1688, caption: "一覧（来週）" },
      { src: "/works/pickup/detail.png", alt: "日ごとの詳細とメモ", width: 780, height: 1688, caption: "日ごとの詳細・メモ" },
      { src: "/works/pickup/settings.png", alt: "設定画面", width: 780, height: 1688, caption: "設定" },
      { src: "/works/pickup/login.png", alt: "合言葉の入力画面", width: 780, height: 1688, caption: "合言葉" },
    ],
  },
  {
    slug: "places",
    title: "行きたい場所リスト",
    catchphrase: "家族の「行ってみたい」を 1 か所に集めて、行く日を決める。",
    summary:
      "SNS やメモ、地図アプリにばらばらに残していた行きたい場所を、家族みんなで同じリストにまとめる Web アプリです。カテゴリで探し、行く日を決めると近い順に並びます。",
    problem:
      "行きたい場所が SNS の保存・メモ・地図アプリに散らばっていて、休みの日に「どこ行く？」となっても見つからない。",
    features: [
      "行きたい場所の登録・編集・削除（名前・カテゴリ・住所・URL・メモ）",
      "「まだ／行った」とカテゴリで絞り込み。カテゴリ別の件数",
      "行く日を決めると「日程を決めたもの」に近い順で表示（過ぎた予定は分けて表示）",
      "Google マップで開くリンク、「行った」の印",
      "誰が登録・更新したかを表示",
    ],
    highlights: [
      {
        title: "家族だけで使える手軽さ",
        body: "アカウント登録なしで、家族の合言葉 1 つで使えます。合言葉を変えると全員のログインが無効になります。",
      },
      {
        title: "迷わない一覧",
        body: "絞り込みと件数表示で、今どこに行けるかがすぐ分かるようにしました。",
      },
    ],
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Supabase", "Vercel", "Vitest"],
    repoUrl: "https://github.com/kotori-code/places-next",
    tags: ["家族向け", "データベース"],
    cover: { emoji: "📍", from: "#3B82F6", to: "#93C5FD" },
    screenshots: [
      { src: "/works/places/home.png", alt: "トップ画面", width: 840, height: 863, caption: "トップ" },
      { src: "/works/places/list.png", alt: "行きたい場所の一覧", width: 840, height: 863, caption: "リスト一覧" },
      { src: "/works/places/schedule.png", alt: "日程を決めた場所の一覧", width: 840, height: 863, caption: "日程を決めたもの" },
      { src: "/works/places/detail.png", alt: "場所の詳細", width: 840, height: 863, caption: "場所の詳細" },
    ],
  },
  {
    slug: "todo",
    title: "やることリスト（LINE 連携）",
    catchphrase: "LINE に送った文が、そのまま ToDo に。",
    summary:
      "タスクの追加・完了・削除ができる ToDo リストです。LINE の公式アカウントに送った文が 1 行 1 件のやることとして追加され、返事のリンクから画面で完了や削除ができます。",
    problem:
      "思いついたやることを、すぐ書き留めたい。わざわざアプリを開くより、いつも使っている LINE に送るだけで済ませたい。",
    features: [
      "やることの追加・完了・削除・元に戻す",
      "LINE に送った文を 1 行 1 件で追加。「一覧」と送ると未完了を返信",
      "LINE のリンクから開くと、画面で完了・削除",
      "ブラウザだけに保存していたやることと、LINE のリストを自動で 1 つにまとめる",
    ],
    highlights: [
      {
        title: "使いやすさの工夫を明文化",
        body: "押せる範囲を 44px 以上に、削除のあとは確認ダイアログではなく「元に戻す」を表示、読み上げやキーボード操作にも対応するなど、5 つの方針を決めて作りました。",
      },
      {
        title: "利用者ごとのリストを安全に",
        body: "LINE の利用者ごとのリストを秘密のトークンで見分け、保存にはトークンそのものではなくハッシュを使っています。",
      },
    ],
    tech: ["Next.js", "TypeScript", "Upstash Redis", "LINE Messaging API", "Vitest"],
    repoUrl: "https://github.com/kotori-code/todo-next",
    tags: ["LINE", "UI/UX"],
    cover: { emoji: "✅", from: "#8B5CF6", to: "#C4B5FD" },
    screenshots: [],
  },
  {
    slug: "weather",
    title: "お天気カレンダー",
    catchphrase: "カレンダーで日付を選んで、天気と「洗濯日和」をチェック。",
    summary:
      "都市名か現在地で、気温・天気・湿度・降水確率を表示する天気予報アプリです。カレンダーの日付は天気で色分けし、日中の天気から洗濯物の乾きやすさを ◎○△× で出します。",
    problem:
      "週の予定を立てるとき、日付ごとの天気と「洗濯物が乾くか」をひと目で知りたい。",
    features: [
      "都市名・現在地で天気を表示。カレンダーで日付を切り替え",
      "時間ごとの天気をバーで 1 時間ずつ確認",
      "洗濯日和予報（日中の降水確率・湿度・気温・風から ◎○△×）",
      "選んだ日の天気を LINE などに共有",
      "よく見る地点を 10 件まで登録",
    ],
    highlights: [
      {
        title: "API キーを守る作り",
        body: "天気のデータはサーバーから取りに行き、ブラウザには API キーを渡さない構成にしました。",
      },
      {
        title: "無料プランの限界を工夫で補う",
        body: "無料の予報は 3 時間ごとのため、前後の予報から 1 時間ごとの目安を計算して表示しています。",
      },
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "OpenWeatherMap API", "Vercel"],
    repoUrl: "https://github.com/kotori-code/weather-next",
    tags: ["外部 API", "生活"],
    cover: { emoji: "☀️", from: "#0EA5E9", to: "#FDE68A" },
    screenshots: [],
  },
];

export function getWork(slug: string): Work | undefined {
  return works.find((work) => work.slug === slug);
}
