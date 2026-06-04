import { questions } from "@/data/questions";
import { typeOrder, type TypeKey } from "@/data/types";

export type AnswerMap = Record<number, TypeKey>;

export function calculateResult(answers: AnswerMap): { type: TypeKey; sub: TypeKey; scores: Record<TypeKey, number> } {
  const scores = Object.fromEntries(typeOrder.map((key) => [key, 0])) as Record<TypeKey, number>;
  const lastSelectedIndex = Object.fromEntries(typeOrder.map((key) => [key, -1])) as Record<TypeKey, number>;

  questions.forEach((question, index) => {
    const selected = answers[question.id];
    if (!selected) return;
    scores[selected] += 1;
    lastSelectedIndex[selected] = index;
  });

  const sorted = [...typeOrder].sort((a, b) => {
    const scoreDiff = scores[b] - scores[a];
    if (scoreDiff !== 0) return scoreDiff;
    return lastSelectedIndex[b] - lastSelectedIndex[a];
  });

  return { type: sorted[0], sub: sorted[1], scores };
}

export function getCompatibility(a: TypeKey, b: TypeKey, goodMatches: TypeKey[], cautionMatches: TypeKey[]) {
  if (a === b) {
    return {
      label: "同属性相性",
      tone: "同じクセを持つから、わかり合うのが早い関係。似ている分、疲れるポイントも重なりやすいので、休み方だけは尊重して。",
    };
  }
  if (goodMatches.includes(b)) {
    return {
      label: "相性◎",
      tone: "自然に助け合いやすい組み合わせ。相手の良さが、自分の魅力をさらに引き出してくれます。",
    };
  }
  if (cautionMatches.includes(b)) {
    return {
      label: "注意相性",
      tone: "惹かれる部分もあるけれど、テンポや価値観の違いで誤解が起きやすい組み合わせ。先に“違って当たり前”と思えると長続きします。",
    };
  }
  return {
    label: "フラット相性",
    tone: "大きくぶつかりにくい、ほどよい距離感の組み合わせ。関係性によって、友達・仕事・恋愛のどれにも育てられます。",
  };
}
