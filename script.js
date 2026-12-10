// 小問名やヒントは、あとからこの部分に入力します。
// hint1・hint2が空欄の場合、そのヒントのボタンは表示されません。
const investigations = [
  {
    title: "捜査１のヒント",
    questions: [
      {
        name: "第１問のヒント",
        hint1: "上の段に書かれている英語の文字列を下の段になるよう並び替えてみよう。",
        hint2: "並び替えたときにまだ使われていない文字は「two」。"
      },
      {
        name: "第２問のヒント",
        hint1: "絵はそれぞれ「金」「曜日」「星」を表します。",
        hint2: "上の段は「金曜日」、下の段は「金星」を表します。それぞれを英語で埋めてみましょう。"
      },
      {
        name: "第３問のヒント",
        hint1: "上、下、左、右をそれぞれ英語で表してみよう。",
        hint2: "例示は「UP」の２文字目、「DOWN」の２文字目のように拾っていくと、「POWER」となる。"
      },
      {
        name: "パスワードのヒント",
        hint1: "全ての問題でアルファベットが関係していることと、答えに注目して考えてみよう。",
        hint2: "問題の答えは「two」「five」「four」。アルファベットで２，５，４番目はそれぞれ「B」「E」「D」。"
      }
    ]
  },
  {
    title: "捜査２-Aのヒント",
    questions: [
      {
  name: "オンスタの看板に関するヒント",
  hints: [
    {
      name: "木が描かれている看板のヒント",
      text: "「ひと」と「き」の写真が使われている。"
    },
    {
      name: "手が描かれている看板のヒント",
      text: "「こま」を持っている。"
    },
    {
      name: "矢が描かれている看板のヒント",
      text: "矢がかなり刺さっている。"
    },
    {
      name: "舌が描かれている看板のヒント",
      text: "「舌」を英語で表すと「タン」。それが5個ある。"
    },
    {
      name: "戦いが描かれている看板のヒント",
      text: "琴を武器にして戦っている。"
    }
  ]
},
      {
  name: "黒い四角に関するヒント",
  hints: [
    {
      name: "ヒント１",
      text: "オンスタの写真からバスがお店の前をどの向きに走っているか考えよう。"
    },
    {
      name: "ヒント２",
      text: "ここは日本なのでバスは左車線を走行していることから向きを推測できる。"
    },
    {
      name: "ヒント３",
      text: "オンスタの右下の投稿時間を参照してバスが通っている順番を考えよう。"
    }
  ]
},
      {
  name: "赤い四角に関するヒント",
  hints: [
    {
      name: "ヒント１",
      text: "「寿」が描かれているオンスタには店の右側にバスがある。見えているバスの向きは前と後ろどちらかを考えよう。"
    },
    {
      name: "ヒント２",
      text: "オレンジのランプが見えることからバスは後ろ向きが見えていると推測できる。"
    },
    {
      name: "ヒント３",
      text: "バスが見えている向きから、「寿」を通って左折していることがわかる。"
    }
  ]
},

    ]
  },

  {
    title: "捜査２-Bのヒント",
    questions: [
    
      {
  name: "音声データに関するヒント",
  hints: [
    {
      name: "ヒント１",
      text: "音声とこれまでのバスの動き方の情報から、F3まで行くことができる。"
    },
    {
      name: "ヒント２",
      text: "工事中の情報より、F3を右折するしかない。"
    },
    {
      name: "ヒント３",
      text: "「バーカ」とはあるお店の名前の一部である。"
    },
    {
      name: "ヒント４",
      text: "「バーカ」とは「Barカウンター」の最初の方。そこを右折すると、あとはこれまでの情報から進むべき道がわかる。"
    }
  ]
},
     

    ]
  },  
  {
    title: "捜査３のヒント",
    questions: [
      {
  name: "道順に関するヒント",
  hints: [
    {
      name: "ヒント１",
      text: "「バスの動き方」をもとに、地下駐車場に向かうための信号の色をどのように変化させればよいのかを考えよう。"
    },
    {
      name: "ヒント２",
      text: "ルートは複数存在する。"
    },
    {
      name: "ヒント３",
      text: "考えられる変更箇所は「E3→E4」「E2→E3→E4」「F2→E2→E3→E4」の3つ。"
    }
  ]
},
    ]
  },

  {
    title: "捜査４のヒント",
    questions: [
      {
  name: "１つめの四角に関するヒント",
  hints: [
    {
      name: "ヒント１",
      text: "爆発後のバスと最初に紹介されたバスの写真を比較してみよう。"
    },
    {
      name: "ヒント２",
      text: "車体の色に注目すると違うことがわかる。"
    }
  ]
},
      {
  name: "２つめの四角に関するヒント",
  hints: [
    {
      name: "ヒント１",
      text: "警視総監から送られてきた写真からバスがどの向きに走っているか考えよう。"
    },
    {
      name: "ヒント２",
      text: "ここは日本で左車線を走行していることから、バスは「こまわり」前を北向きに進行していることが推測できる。"
    },
    {
      name: "ヒント３",
      text: "これまでの情報から、バスのルートをたどっていくとある場所の周りを周回している。"
    }
  ]
},
    ]
  },
  {
    title: "捜査５のヒント",
    questions: [
      {
  name: "安全地帯特定に関するヒント",
  hints: [
    {
      name: "ヒント１",
      text: "オンスタの情報から、4つの候補うちの人がいない可能性のあるところを特定しよう。"
    },
    {
      name: "ヒント２",
      text: "オンスタの情報から、人がいない可能性があるのは「猫島公園」「八重山橋」と特定できる。"
    },
    {
      name: "ヒント３",
      text: "交通規制の情報から、2つのうち1つは行くことが不可能。"
    },
    {
      name: "ヒント４",
      text: "猫島の前に信号がないので、C3からまっすぐ向かうしかないが、C2～C3は通行止めなので、「猫島公園」に行くことは不可能。"
    }
  ]
},
      {
  name: "安全地帯までの誘導に関するヒント",
  hints: [
    {
      name: "ヒント１",
      text: "「八重山高校」から「八重山橋」まで、信号の変更を3回以内にして向かわせるルートは2種類ある。"
    },
    {
      name: "ヒント２",
      text: "1つ目の信号変更箇所は、「B5」「C5」「D5」。2つ目のルートの信号変更箇所は、「B4」「C5」「D5」"
    }
  ]
},
    ]
  },
];

/*
小問を追加するときの記入例：

{
  name: "小問1",
  hint1: "ヒント1の内容",
  hint2: "ヒント2の内容"
}

例：
{
  title: "捜査1のヒント",
  questions: [
    {
      name: "小問1",
      hint1: "まず、イラストの中にある数字に注目してください。",
      hint2: "数字を小さい順に並べてみましょう。"
    },
    {
      name: "小問2",
      hint1: "文章の最初の文字を見てみましょう。",
      hint2: "最初の文字を上から読んでみてください。"
    }
  ]
}
*/

const links = document.querySelector("#investigation-links");
const detail = document.querySelector("#detail");
const pageTitle = document.querySelector("#page-title");
const questionList = document.querySelector("#question-list");

investigations.forEach((investigation, index) => {
  const link = document.createElement("a");
  link.className = "investigation-link";
  link.href = `?investigation=${index + 1}`;

  const title = document.createElement("strong");
  title.textContent = investigation.title;

  const description = document.createElement("span");

  link.append(title, description);
  links.append(link);
});

function showInvestigation(number) {
  const investigation = investigations[number - 1];

  if (!investigation) return;

  links.hidden = true;
  document.querySelector(".intro").hidden = true;
  detail.hidden = false;
  pageTitle.textContent = investigation.title;

  if (investigation.questions.length === 0) {
    const message = document.createElement("p");
    message.className = "notice";
    message.textContent =
      "この捜査の小問とヒントは、あとから追加できます。";
    questionList.replaceChildren(message);
    return;
  }

  questionList.replaceChildren();

  investigation.questions.forEach((question) => {
    const card = document.createElement("section");
    card.className = "question-card";

    const heading = document.createElement("h3");
    heading.textContent = question.name;
    card.append(heading);

const hints = question.hints || [
  { name: question.hint1Name || "ヒント1", text: question.hint1 },
  { name: question.hint2Name || "ヒント2", text: question.hint2 }
];

hints.forEach((hint) => {
  if (!hint.text) return;

  const button = document.createElement("button");
  button.className = "hint-button";
  button.type = "button";
  button.textContent = `${hint.name}を見る`;

  const hintText = document.createElement("p");
  hintText.className = "hint-text";
  hintText.textContent = hint.text;
  hintText.hidden = true;

  button.addEventListener("click", () => {
    hintText.hidden = !hintText.hidden;
    button.textContent = hintText.hidden
      ? `${hint.name}を見る`
      : `${hint.name}を閉じる`;
  });

  card.append(button, hintText);
});

    questionList.append(card);
  });
}

const params = new URLSearchParams(window.location.search);
const investigationNumber = Number(params.get("investigation"));

if (investigationNumber) {
  showInvestigation(investigationNumber);
}