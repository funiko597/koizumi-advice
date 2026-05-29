const messages = [
  "前に進むということは、後ろに下がっていないということです。",
  "今日できることを今日やる。それが今日できるということです。",
  "休む時は休む。なぜなら、休む時間は休むためにあるからです。",
  "迷っている時は、まだ決めていないということなんです。",
  "朝が来たということは、もう朝が来ているということです。",
  "小さな一歩でも、一歩は一歩。つまり、歩いているということです。",
  "やる気が出ない日は、やる気が出ていない日として向き合えばいいんです。",
  "続けるコツは、続けることをやめないことだと思います。",
  "失敗を恐れない第一歩は、失敗を恐れすぎないことです。",
  "明日の自分を助けるのは、今日の自分かもしれない。だから今日は今日なんです。"
];

const message = document.querySelector("#message");
const button = document.querySelector("#adviceButton");

let lastIndex = -1;

function pickMessage() {
  let nextIndex = Math.floor(Math.random() * messages.length);

  while (messages.length > 1 && nextIndex === lastIndex) {
    nextIndex = Math.floor(Math.random() * messages.length);
  }

  lastIndex = nextIndex;
  return messages[nextIndex];
}

button.addEventListener("click", () => {
  message.textContent = pickMessage();
  message.classList.remove("pop");
  void message.offsetWidth;
  message.classList.add("pop");
});
