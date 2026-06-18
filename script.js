const grid = document.getElementById("ramenGrid");
const typeButtons = document.getElementById("typeButtons");
let activeType = "all";

const typeGroups = {
  "二郎系": ["二郎系"],
  "豚骨": ["豚骨"],
  "塩": ["塩"],
  "醤油": ["醤油"],
  "魚介": ["魚介"],
  "その他": ["皿台湾", "鶏ガラ"]
};

function render() {
  const type = activeType;
  const filtered = type === "all" ? ramenShops : ramenShops.filter(s => {
    const group = typeGroups[type];
    return group && s.types.some(t => group.includes(t));
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p class="no-result">見つかりませんでした</p>`;
    return;
  }

  let guideHtml = "";
  if (type === "all" || type === "二郎系") {
    guideHtml = `<div class="guide-wrap">
      <button class="guide-btn" id="guideToggle">🍜 初心者向け二郎系の選び方</button>
      <div class="guide-content" id="guideContent">
        <h3>二郎系 比較表</h3>
        <div class="guide-table-wrap">
          <table class="guide-table">
            <thead>
              <tr>
                <th>店舗</th>
                <th>分類</th>
                <th>アブラ</th>
                <th>ヤサイの味</th>
                <th>麺</th>
                <th>備考</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>大曽根二郎</td>
                <td>本家二郎</td>
                <td>背脂</td>
                <td>しっかり味つき</td>
                <td>デロ麺（やわめ）</td>
                <td>直系。めっちゃ並ぶ。レンゲなし。</td>
              </tr>
              <tr>
                <td>ラーメン大</td>
                <td>二郎系</td>
                <td>液体アブラ</td>
                <td>薄め（カラメ増し推奨）</td>
                <td>普通かちょい硬め</td>
                <td>大曽根と味が近い。麺がおいしい。そこまで並ばない。ニンニクが辛いので増さない方がいい。</td>
              </tr>
              <tr>
                <td>ラーメン（八田）</td>
                <td>二郎系</td>
                <td>背脂</td>
                <td>薄め（カラメ増し推奨）</td>
                <td>普通</td>
                <td>大曽根と似てる。それなりに混んでる。</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="guide-note">濃厚さを重要視したい人 … <strong>ラーメンエボシ、夢を語れ</strong></div>
        <h3>初心者向けオーダーのコツ</h3>
        <ul>
          <li><strong>麺少なめ（または小）</strong>で注文すると後悔しにくい</li>
          <li>麺カタ、ヤワめは<strong>食券を出すとき（麺量を先に聞かれる場合はそのタイミング）に申告</strong>で注文する</li>
          <li><strong>ヤサイマシ、マシマシ</strong>は上級者向け。初回は「ちょいマシ」か「普通」で</li>
          <li><strong>ニンニク</strong>入れると味が締まる。休みの前日がおすすめ</li>
          <li><strong>アブラ（背脂多め）</strong>はスープの風味を引き立てる</li>
          <li><strong>カラメ（醤油多め）</strong>はスープが薄く感じる時に</li>        </ul>
      </div>
    </div>`;
  }

  grid.innerHTML = guideHtml + filtered.map((s) => {
    const images = s.images || [s.image];
    const multi = images.length > 1;
    return `
    <div class="ramen-card" data-url="${s.url}">
      <div class="ramen-img-wrap">
        <img src="${s.image}" alt="${s.name}" loading="lazy"
          ${multi ? `class="ramen-img-switchable" data-images='${JSON.stringify(images)}' data-index="0"` : ""}>
        ${multi ? `<div class="img-dots">${images.map((_, i) => `<span class="dot${i === 0 ? " active" : ""}"></span>`).join("")}</div>` : ""}
        <span class="view-label">食べログ ↗</span>
      </div>
      <div class="ramen-card-body">
        <div class="ramen-card-header">
          <span class="ramen-name">${s.name}</span>
          <span class="tag tag-area">${s.station}</span>
        </div>
        <div class="ramen-tags">
          ${s.types.map(t => `<span class="tag tag-type">${t}</span>`).join("")}
        </div>
        <p class="ramen-description">${s.description}</p>
        ${s.recommend ? `<div class="ramen-recommend">おすすめ: ${s.recommend.join(" / ")}</div>` : ""}
        <div class="ramen-meta">
          ${s.price ? `<span class="ramen-price">${s.price}</span>` : ""}
          ${s.hours ? `<span>${s.hours}</span>` : ""}
        </div>
      </div>
    </div>`;
  }).join("");
}

grid.addEventListener("click", (e) => {
  const img = e.target.closest(".ramen-img-switchable");
  if (img) {
    e.stopPropagation();
    const images = JSON.parse(img.dataset.images);
    const idx = (parseInt(img.dataset.index) + 1) % images.length;
    img.src = images[idx];
    img.dataset.index = idx;
    const dots = img.parentElement.querySelectorAll(".dot");
    dots.forEach((d, i) => d.classList.toggle("active", i === idx));
    return;
  }
  const card = e.target.closest(".ramen-card");
  if (card && card.dataset.url && card.dataset.url !== "#") {
    window.open(card.dataset.url, "_blank");
  }
});

typeButtons.addEventListener("click", (e) => {
  const btn = e.target.closest(".type-btn");
  if (!btn) return;
  typeButtons.querySelectorAll(".type-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  activeType = btn.dataset.type;
  render();
});

document.addEventListener("click", (e) => {
  const toggle = e.target.closest("#guideToggle");
  if (!toggle) return;
  const content = document.getElementById("guideContent");
  content.classList.toggle("open");
  toggle.classList.toggle("open");
});

render();
