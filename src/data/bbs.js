// BBS (Berg Balance Scale) - 14項目
// Berg KO, et al. 1989
// 各項目0-4点、合計0-56点
// ⚠️ TODO: 原著確認 - 評価基準の文言は要確認

export const bbs = {
  id: "bbs",
  title: "BBS",
  fullName: "Berg Balance Scale",
  description: "14項目の課題でバランス能力を評価。各項目0(最重度障害)〜4(正常)。",
  scoreRange: { min: 0, max: 56 },
  interpretation: [
    { threshold: 47, direction: "below", label: "転倒リスク域 (<47)", tone: "warn", note: "PDでの転倒予測カットオフ (Lim 2005等)" },
    { threshold: 41, direction: "below", label: "高転倒リスク (<41)", tone: "danger", note: "高齢者全般での高リスク域" },
  ],
  items: [
    {
      no: 1,
      question: "座位から立位",
      instruction: "「手は使わずに立ち上がってください」",
      options: [
        { value: 4, label: "手を使わず、安定して立ち上がれる" },
        { value: 3, label: "手を使うが、自力で立ち上がれる" },
        { value: 2, label: "数回試みた後、手を使って立ち上がれる" },
        { value: 1, label: "立ち上がるか安定するのに最小限の介助が必要" },
        { value: 0, label: "中等度〜最大限の介助が必要" },
      ],
    },
    {
      no: 2,
      question: "立位保持（支持なし）",
      instruction: "「2分間、支えなしで立っていてください」",
      options: [
        { value: 4, label: "2分間安全に立位保持" },
        { value: 3, label: "監視下で2分間立位保持" },
        { value: 2, label: "支えなしで30秒立位保持" },
        { value: 1, label: "数回試みて30秒支えなしで立位保持" },
        { value: 0, label: "介助なしには30秒立位保持できない" },
      ],
    },
    {
      no: 3,
      question: "座位保持（背もたれなし、足は床またはステップ上）",
      instruction: "「腕を組んで2分間座っていてください」",
      options: [
        { value: 4, label: "2分間安全・確実に座位保持" },
        { value: 3, label: "監視下で2分間座位保持" },
        { value: 2, label: "30秒座位保持" },
        { value: 1, label: "10秒座位保持" },
        { value: 0, label: "介助なしには10秒座位保持できない" },
      ],
    },
    {
      no: 4,
      question: "立位から座位",
      instruction: "「座ってください」",
      options: [
        { value: 4, label: "手をほとんど使わず安全に座れる" },
        { value: 3, label: "手で座位への動きをコントロール" },
        { value: 2, label: "下腿を椅子に押し当てて座位への動きをコントロール" },
        { value: 1, label: "自力で座れるが、座位への下降をコントロールできない" },
        { value: 0, label: "座るのに介助が必要" },
      ],
    },
    {
      no: 5,
      question: "移乗",
      instruction: "「肘掛けのある椅子と、ない椅子の間を移ってください」",
      options: [
        { value: 4, label: "手の使用は少しで安全に移乗" },
        { value: 3, label: "手を確実に使い安全に移乗" },
        { value: 2, label: "口頭指示や監視で移乗" },
        { value: 1, label: "1人の介助が必要" },
        { value: 0, label: "安全のため2人の介助または監視が必要" },
      ],
    },
    {
      no: 6,
      question: "閉眼立位",
      instruction: "「目を閉じて10秒間立っていてください」",
      options: [
        { value: 4, label: "10秒間安全に立位保持" },
        { value: 3, label: "監視下で10秒立位保持" },
        { value: 2, label: "3秒間立位保持" },
        { value: 1, label: "目を閉じていられないが3秒間立位安定" },
        { value: 0, label: "転倒を避けるのに介助が必要" },
      ],
    },
    {
      no: 7,
      question: "閉脚立位",
      instruction: "「足を揃えて支えなしで立ってください」",
      options: [
        { value: 4, label: "自力で足を揃え1分間安全に立位保持" },
        { value: 3, label: "自力で足を揃え監視下で1分間立位保持" },
        { value: 2, label: "自力で足を揃えるが30秒保持できない" },
        { value: 1, label: "足を揃えるのに介助、足を揃えて15秒立位保持" },
        { value: 0, label: "足を揃えるのに介助、15秒立位保持できない" },
      ],
    },
    {
      no: 8,
      question: "立位での前方リーチ",
      instruction: "「腕を90度上げ、できるだけ前方に手を伸ばしてください」",
      options: [
        { value: 4, label: "前方に確実に25cm以上届く" },
        { value: 3, label: "前方に12cm以上届く" },
        { value: 2, label: "前方に5cm以上届く" },
        { value: 1, label: "前方にリーチするが監視が必要" },
        { value: 0, label: "前方リーチで転倒する、外部からの介助が必要" },
      ],
    },
    {
      no: 9,
      question: "床から物を拾う",
      instruction: "「足元に置いた靴を拾ってください」",
      options: [
        { value: 4, label: "確実かつ容易に拾える" },
        { value: 3, label: "拾えるが監視が必要" },
        { value: 2, label: "拾えないが2-5cmまで近づき独力でバランス保持" },
        { value: 1, label: "拾えず試みるのに監視が必要" },
        { value: 0, label: "試みることもできない、転倒を避けるのに介助が必要" },
      ],
    },
    {
      no: 10,
      question: "立位で左右の肩越しに後ろを振り向く",
      instruction: "「左右の肩越しに後ろを見てください」",
      options: [
        { value: 4, label: "両側に振り向け体重移動も良好" },
        { value: 3, label: "片側のみ振り向け、もう片側は体重移動少" },
        { value: 2, label: "横にしか振り向けないがバランス保持" },
        { value: 1, label: "振り向くのに監視が必要" },
        { value: 0, label: "転倒を防ぐため介助が必要" },
      ],
    },
    {
      no: 11,
      question: "360度方向転換",
      instruction: "「全身で1周してください、停止して反対側にも1周してください」",
      options: [
        { value: 4, label: "両側で4秒以内に安全に360度回転" },
        { value: 3, label: "片側のみ4秒以内に安全に360度回転" },
        { value: 2, label: "ゆっくり安全に360度回転" },
        { value: 1, label: "綿密な監視や口頭指示が必要" },
        { value: 0, label: "回転時に介助が必要" },
      ],
    },
    {
      no: 12,
      question: "段差への交互の足のせ",
      instruction: "「左右の足を交互に段に乗せ降ろしを4回ずつしてください」",
      options: [
        { value: 4, label: "支持なし安全に20秒以内に8回完了" },
        { value: 3, label: "支持なしで8回完了するが20秒以上" },
        { value: 2, label: "監視下で支持なし4回完了" },
        { value: 1, label: "最小限の介助で2回以上完了" },
        { value: 0, label: "転倒を避けるのに介助が必要、試みることができない" },
      ],
    },
    {
      no: 13,
      question: "継ぎ足立位",
      instruction: "「片方の足を他方のすぐ前に置いてください」",
      options: [
        { value: 4, label: "自力で継ぎ足にし30秒保持" },
        { value: 3, label: "自力で足を前に出し30秒保持" },
        { value: 2, label: "自力で小さな歩幅で30秒保持" },
        { value: 1, label: "足を出すのに介助、15秒保持" },
        { value: 0, label: "足を出す/立位保持にバランスを崩す" },
      ],
    },
    {
      no: 14,
      question: "片脚立位",
      instruction: "「支えなしでできる限り長く片足で立ってください」",
      options: [
        { value: 4, label: "自力で10秒以上保持" },
        { value: 3, label: "自力で5-10秒保持" },
        { value: 2, label: "自力で3秒以上保持" },
        { value: 1, label: "片脚立位を試みるが3秒保持できないが立位保持" },
        { value: 0, label: "試みることができない、転倒を避けるため介助" },
      ],
    },
  ],
};
