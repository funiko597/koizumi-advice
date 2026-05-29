const comics = [
  {
    face: "汗",
    sound: "ダラ",
    caption: "何もしてないのに大仕事感。",
    speech: "汗。それは、がんばったフリの証拠。"
  },
  {
    face: "寝",
    sound: "スヤ",
    caption: "会議中の魂だけ外出中。",
    speech: "寝。目を閉じれば、だいたい解決。"
  },
  {
    face: "腹",
    sound: "グウ",
    caption: "正義より先に昼ごはん。",
    speech: "腹。世界はまず、おにぎりから。"
  },
  {
    face: "無",
    sound: "シン",
    caption: "返事をしたい気持ちはある。",
    speech: "無。考えすぎて、逆に何もない。"
  },
  {
    face: "謎",
    sound: "ナゼ",
    caption: "本人にも説明できないポーズ。",
    speech: "謎。わからなさが、今日の主役。"
  },
  {
    face: "遅",
    sound: "ズサ",
    caption: "間に合ってないのに堂々入場。",
    speech: "遅。急いだ気持ちは先に着いた。"
  },
  {
    face: "金",
    sound: "チャリ",
    caption: "財布の中だけ冬が来た。",
    speech: "金。あると思ったら、レシートだった。"
  },
  {
    face: "愛",
    sound: "ドキ",
    caption: "ハートより胃もたれが強い。",
    speech: "愛。好きすぎて、変な顔になった。"
  },
  {
    face: "勝",
    sound: "バーン",
    caption: "勝因は、たぶん相手の寝坊。",
    speech: "勝。理由はあとから考える。"
  },
  {
    face: "米",
    sound: "モリ",
    caption: "だいたいの元気は炊飯器から来る。",
    speech: "米。一粒でも、気持ちは大盛り。"
  }
];

const comic = document.querySelector(".comic");
const face = document.querySelector("#face");
const sound = document.querySelector("#sound");
const caption = document.querySelector("#caption");
const speech = document.querySelector("#speech");
const button = document.querySelector("#comicButton");

let lastIndex = -1;

function pickComic() {
  let nextIndex = Math.floor(Math.random() * comics.length);

  while (comics.length > 1 && nextIndex === lastIndex) {
    nextIndex = Math.floor(Math.random() * comics.length);
  }

  lastIndex = nextIndex;
  return comics[nextIndex];
}

function showComic() {
  const nextComic = pickComic();

  face.textContent = nextComic.face;
  sound.textContent = nextComic.sound;
  caption.textContent = nextComic.caption;
  speech.textContent = nextComic.speech;

  comic.classList.remove("pop");
  void comic.offsetWidth;
  comic.classList.add("pop");
}

button.addEventListener("click", showComic);
