const cats = [
  " /\\_/\\\n( o.o )\n > ^ <",
  " /\\_/\\\n( -.- )\n > ^ <",
  " /\\_/\\\n( ^.^ )\n  (\")(\")",
  "|\\__/,|   (`\\\n|_ _  |.--.) )\n( T   )     /\n(((^_(((/(((_/",
  " =^..^=",
  " /\\___/\\\n ( o_o )\n  =_Y_=",
  " ,_     _,\n |\\\\___//|\n |=6   6=|\n \\=._Y_.=/"
];

const box = document.getElementById("box");
const hint = document.getElementById("hint");
const count = document.getElementById("count");
let total = 0;

function spawnCat() {
  if (total === 0) hint.style.display = "none";
  const el = document.createElement("pre");
  el.className = "cat";
  el.textContent = cats[Math.floor(Math.random() * cats.length)];
  box.appendChild(el);

  // keep the cat fully inside the box
  const maxX = Math.max(0, box.clientWidth - el.offsetWidth - 4);
  const maxY = Math.max(0, box.clientHeight - el.offsetHeight - 4);
  el.style.left = Math.random() * maxX + "px";
  el.style.top = Math.random() * maxY + "px";

  total++;
  count.textContent = total + (total === 1 ? " cat" : " cats") + " in the box";
}

function emptyBox() {
  box.querySelectorAll(".cat").forEach(c => c.remove());
  total = 0;
  hint.style.display = "flex";
  count.textContent = "";
}

document.getElementById("spawn").addEventListener("click", spawnCat);
document.getElementById("clear").addEventListener("click", emptyBox);
