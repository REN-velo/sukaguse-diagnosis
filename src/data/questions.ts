import type { TypeKey } from "./types";

export type Question = {
  id: number;
  text: string;
  options: { text: string; type: TypeKey }[];
};

export const questions: Question[] = [
  { id: 1, text: "グループで空気が止まったとき、あなたは？", options: [ { text: "自分から声を出して場を動かす", type: "fire" }, { text: "誰かが話しやすいように、やさしく反応する", type: "water" }, { text: "軽い冗談や話題で空気をゆるめる", type: "wind" }, { text: "今やることを整理して進める", type: "earth" } ] },
  { id: 2, text: "初対面の場で、あなたに近いのは？", options: [ { text: "面白い切り口で一気に距離を縮める", type: "thunder" }, { text: "無理せず、少しずつ関係を育てる", type: "grass" }, { text: "まず相手や場の様子を静かに見る", type: "ice" }, { text: "明るく話しかけて空気をやわらげる", type: "light" } ] },
  { id: 3, text: "人間関係で、つい大事にしてしまうものは？", options: [ { text: "言葉の奥にある本音", type: "shadow" }, { text: "その人だけの雰囲気やセンス", type: "star" }, { text: "近すぎず遠すぎない距離感", type: "mist" }, { text: "約束や信頼をちゃんと守ること", type: "iron" } ] },
  { id: 4, text: "チームで何かを始めるとき、あなたは？", options: [ { text: "まず動いて、みんなを巻き込む", type: "fire" }, { text: "新しいアイデアや突破口を出す", type: "thunder" }, { text: "前向きな空気を作って背中を押す", type: "light" }, { text: "自分らしい見せ方や方向性を考える", type: "star" } ] },
  { id: 5, text: "友達が悩んでいるとき、あなたは？", options: [ { text: "まず気持ちを受け止めて聞く", type: "water" }, { text: "時間をかけて、そっと見守る", type: "grass" }, { text: "本当は何に傷ついているのか考える", type: "shadow" }, { text: "必要なら少し距離を置ける余白も作る", type: "mist" } ] },
  { id: 6, text: "トラブルが起きたとき、あなたに近いのは？", options: [ { text: "場を軽くして、重くなりすぎないようにする", type: "wind" }, { text: "現実的に何をすべきか整理する", type: "earth" }, { text: "感情に流されず、冷静に判断する", type: "ice" }, { text: "筋が通っているか、約束が守られているかを見る", type: "iron" } ] },
  { id: 7, text: "あなたの“好かれグセ”に近いのは？", options: [ { text: "人のやる気に火をつける", type: "fire" }, { text: "相手のペースを大事にできる", type: "grass" }, { text: "場の空気を軽くできる", type: "wind" }, { text: "人の良いところを見つけて照らせる", type: "light" } ] },
  { id: 8, text: "会話中に、あなたがよくやることは？", options: [ { text: "相手の反応や気持ちを見ながら話す", type: "water" }, { text: "ふと思いついたことをすぐ言う", type: "thunder" }, { text: "話を現実的な方向に整理する", type: "earth" }, { text: "言葉の裏にある本音を考える", type: "shadow" } ] },
  { id: 9, text: "あなたが一人の時間にしがちなことは？", options: [ { text: "頭を冷やして、自分の中で整理する", type: "ice" }, { text: "好きな世界観やこだわりを深める", type: "star" }, { text: "誰にも説明せず、静かに回復する", type: "mist" }, { text: "自分の考えや信念を確認する", type: "iron" } ] },
  { id: 10, text: "恋愛や親しい関係で、あなたに近いのは？", options: [ { text: "好きになるとわかりやすい", type: "fire" }, { text: "相手の気持ちを考えすぎる", type: "water" }, { text: "楽しいノリや会話を大事にしたい", type: "thunder" }, { text: "ゆっくり信頼を育てていきたい", type: "grass" } ] },
  { id: 11, text: "仕事や学校で、自然とやりがちな役割は？", options: [ { text: "人と人をつないで場を回す", type: "wind" }, { text: "土台や段取りを整える", type: "earth" }, { text: "みんなが前向きになれる空気を作る", type: "light" }, { text: "冷静にリスクや状況を見る", type: "ice" } ] },
  { id: 12, text: "深く仲良くなると出やすい一面は？", options: [ { text: "かなり人の変化に気づく", type: "shadow" }, { text: "実は自分の美意識やこだわりが強い", type: "star" }, { text: "安心した相手には少しずつ素直になる", type: "mist" }, { text: "信頼した人にはかなり情が深い", type: "iron" } ] },
  { id: 13, text: "何かを形にするとき、あなたは？", options: [ { text: "熱量で一気に進める", type: "fire" }, { text: "ちゃんと現実的に進める", type: "earth" }, { text: "ひらめきで突破口を作る", type: "thunder" }, { text: "見せ方や世界観にこだわる", type: "star" } ] },
  { id: 14, text: "人間関係で心地いいのは？", options: [ { text: "重くなりすぎず、軽やかに話せる関係", type: "wind" }, { text: "相手の気持ちを大切にし合える関係", type: "water" }, { text: "時間をかけて自然に続く関係", type: "grass" }, { text: "お互いの一人時間も尊重できる関係", type: "mist" } ] },
  { id: 15, text: "あなたの“誤解されグセ”に近いのは？", options: [ { text: "冷たいと思われる", type: "ice" }, { text: "明るすぎて悩みがなさそうに見える", type: "light" }, { text: "考えすぎて重く見える", type: "shadow" }, { text: "頑固に見える", type: "iron" } ] },
  { id: 16, text: "SNSやLINEで出やすいクセは？", options: [ { text: "話題が軽やかに飛ぶ", type: "wind" }, { text: "文章のニュアンスまで気になる", type: "shadow" }, { text: "投稿やアイコンに世界観が出る", type: "star" }, { text: "思ったより熱量のある返信をしがち", type: "fire" } ] },
  { id: 17, text: "落ち込んだとき、あなたは？", options: [ { text: "誰かに気持ちをわかってほしい", type: "water" }, { text: "まず現実的に立て直す方法を考える", type: "earth" }, { text: "静かに距離を置いて回復したい", type: "mist" }, { text: "自分の中の基準や信念に戻る", type: "iron" } ] },
  { id: 18, text: "急な変化が起きたとき、あなたは？", options: [ { text: "面白そうならすぐ反応する", type: "thunder" }, { text: "無理なく馴染むまで時間をかける", type: "grass" }, { text: "まず状況と段取りを整理する", type: "earth" }, { text: "軽く受け止めて場の空気をほぐす", type: "wind" } ] },
  { id: 19, text: "周りから見たあなたの印象に近いのは？", options: [ { text: "エネルギーがある", type: "fire" }, { text: "やさしくて受け止め上手", type: "water" }, { text: "落ち着いていて冷静", type: "ice" }, { text: "明るくて前向き", type: "light" } ] },
  { id: 20, text: "最後に、一番近いものを選ぶなら？", options: [ { text: "一言で空気を変えるひらめきがある", type: "thunder" }, { text: "少しずつ関係を育てるのが得意", type: "grass" }, { text: "感情に流されず、冷静に見られる", type: "ice" }, { text: "人の良いところを見つけるのが得意", type: "light" } ] },
];
