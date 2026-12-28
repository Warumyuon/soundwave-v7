// GIAO DIỆN VÀ CHỨC NĂNG CHÍNH
const user = load("sw_session", null);
$("#login-screen").hidden = !!user;
$("#app").hidden = !user;

// Dữ liệu riêng của từng người dùng
const KEY = "sw2_data_" + user;
const data = load(KEY, { liked: [], history: [], follows: [], playlists: [] });
const persist = () => save(KEY, data);

const PREVIEW = 30;                 // số giây nghe thử
let view = "home";
let tag = "";                       // thể loại hoặc tâm trạng đang lọc ("" = tất cả)
let queue = SONGS.map(s => s.id);   // danh sách đang phát
let currentId = 1;
let playing = false, seconds = 0;
const audio = new Audio();

const song = (id) => SONGS.find(s => s.id === id);
// Chống chèn mã HTML khi hiển thị chữ do người dùng nhập
const safe = (s) => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
// Bỏ dấu để gõ "pho" vẫn tìm được "Phố"
const plain = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
const ytLink = (s) => `https://www.youtube.com/watch?v=${s.yt}`;
// Bài chưa có link SoundCloud riêng thì mở trang tìm kiếm
const scLink = (s) => s.sc || `https://soundcloud.com/search?q=${encodeURIComponent(s.title + " " + s.artist)}`;
const links = (s) => `<a href="${ytLink(s)}" target="_blank" rel="noopener">Nghe full trên YouTube</a>
  <a href="${scLink(s)}" target="_blank" rel="noopener">SoundCloud</a>`;
// Muốn đổi ảnh bìa từng bài: thêm cover: "img/ten.jpg" trong data.js
const cover = (s) => s.cover || "img/cover.jpg";

// ---------- PHÂN LOẠI ----------
const tagsOf = (s) => [s.genre, ...s.moods];
const filtered = () => SONGS.filter(s => !tag || tagsOf(s).includes(tag));
// Chuỗi dùng để tìm: tên, nghệ sĩ, thể loại, tâm trạng (cả tiếng Việt)
const searchText = (s) => plain([s.title, s.artist, ...tagsOf(s), ...s.moods.map(m => VIETNAMESE[m] || "")].join(" | "));
const chip = (value, label = value) =>
  `<button class="chip ${tag === value ? "on" : ""}" data-tag="${value}">${label}</button>`;
function filterBar() {
  const moods = [...new Set(SONGS.flatMap(s => s.moods))];
  const genres = [...new Set(SONGS.map(s => s.genre))];
  return `<div class="bar">${chip("", "Tất cả")}${moods.map(m => chip(m)).join("")}</div>
    <div class="bar">${genres.map(g => chip(g)).join("")}</div>`;
}

// ---------- CÁC THÀNH PHẦN HIỂN THỊ ----------
function actions(s) {
  const liked = data.liked.includes(s.id);
  const options = data.playlists.map((p, i) => `<option value="${i}">${safe(p.name)}</option>`).join("");
  return `<div class="actions">
    <button data-like="${s.id}" class="${liked ? "on" : ""}">${liked ? "♥" : "♡"}</button>
    <select data-add="${s.id}" aria-label="Thêm vào playlist"><option value="">＋</option>${options}<option value="new">Tạo playlist mới…</option></select>
    ${links(s)}
  </div>`;
}

const playButton = (id) => `<button class="round" data-play="${id}">${id === currentId && playing ? "■" : "▶"}</button>`;

const card = (s) => `<article class="card">
  <div class="art"><img src="${cover(s)}" alt="">${playButton(s.id)}</div>
  <b>${s.title}</b><small>${s.artist}</small><div>${chip(s.genre)}</div>${actions(s)}</article>`;

const row = (s) => `<div class="row">${playButton(s.id)}<img src="${cover(s)}" alt="">
  <div class="name"><b>${s.title}</b><small>${s.artist} · ${s.genre}</small></div>${actions(s)}</div>`;

const list = (songs, template, empty) =>
  songs.length ? songs.map(template).join("") : `<p class="empty">${empty}</p>`;

// ---------- CÁC TRANG ----------
const pages = {
  home: () => `<h2>Khám phá nhạc</h2><div class="grid">${list(filtered(), card, "Chưa có bài thuộc loại này.")}</div>`,
  discover: () => `<h2>Danh sách bài hát</h2>${list(filtered(), row, "Chưa có bài thuộc loại này.")}`,
  library: () => `<h2>Bài đã thích</h2>${list(data.liked.map(song), row, "Bấm ♡ để lưu bài hát.")}
    <h2>Nghe thử gần đây</h2>${list(data.history.map(song), row, "Bạn chưa nghe bài nào.")}`,
  playlist: () => `<h2>Playlist</h2><button class="primary" data-new>＋ Tạo playlist</button>
    ${data.playlists.map((p, i) => `<h3>${safe(p.name)}
        <button data-start="${i}">▶ Phát</button> <button data-delete="${i}">Xóa playlist</button></h3>
      ${list(p.songs.map(song), s => `<div class="item">${row(s)}<button data-remove="${i}:${s.id}">✕</button></div>`, "Playlist đang trống.")}`).join("")}`
};

function render() {
  const keyword = plain($("#search").value.trim());
  if (keyword) {
    // Kết hợp ô tìm kiếm với nút lọc đang chọn
    const found = filtered().filter(s => searchText(s).includes(keyword));
    $("#content").innerHTML = `<h2>Kết quả tìm kiếm (${found.length})</h2>${list(found, row, "Không tìm thấy bài hát phù hợp.")}`;
  } else {
    $("#content").innerHTML = pages[view]();
  }
  $("#filters").innerHTML = keyword || view === "home" || view === "discover" ? filterBar() : "";
  document.querySelectorAll("#menu button").forEach(b => b.classList.toggle("on", b.dataset.view === view));
  updatePlayer();
}

// ---------- NGHE THỬ 30 GIÂY ----------
function stopPreview() {
  audio.pause();
  playing = false;
  seconds = 0;
  updatePlayer();
}

function playSong(id) {
  stopPreview();
  currentId = id;
  $("#notice").textContent = "";
  audio.src = song(id).audio;
  playing = true;
  audio.play().catch(err => {
    if (err.name === "AbortError") return;   // người dùng đã chuyển bài
    playFailed();
  });
  data.history = [id, ...data.history.filter(x => x !== id)].slice(0, 6);
  persist();
  render();
}

function playFailed() {
  stopPreview();
  $("#notice").textContent = `Không phát được ${song(currentId).audio}. Kiểm tra file trong thư mục audio.`;
}

function finishPreview() {
  stopPreview();
  $("#notice").textContent = "Hết bản demo. Bấm link để nghe full.";
}

audio.onerror = playFailed;
audio.onended = finishPreview;
audio.ontimeupdate = () => {
  if (!playing) return;
  if (audio.currentTime >= PREVIEW) return finishPreview();
  seconds = Math.floor(audio.currentTime);
  updatePlayer();
};

function toggle(id) {
  if (id === currentId && playing) { stopPreview(); render(); }
  else playSong(id);
}

// step = 1: bài sau, step = -1: bài trước
function move(step) {
  const i = queue.indexOf(currentId);
  playSong(queue[(i + step + queue.length) % queue.length]);
}

function updatePlayer() {
  const s = song(currentId);
  $("#now-cover").src = cover(s);
  $("#now-title").textContent = s.title;
  $("#now-artist").textContent = s.artist;
  $("#now-links").innerHTML = links(s);
  $("#play").textContent = playing ? "■" : "▶";
  $("#bar").value = seconds;
  $("#time").textContent = `${seconds} / ${PREVIEW}s`;
  document.querySelectorAll("[data-play]").forEach(b =>
    b.textContent = Number(b.dataset.play) === currentId && playing ? "■" : "▶");
}

function toggleLike(id) {
  data.liked = data.liked.includes(id) ? data.liked.filter(x => x !== id) : [...data.liked, id];
  persist();
  render();
}

function createPlaylist(firstSong) {
  const name = (prompt("Tên playlist mới:") || "").trim();
  if (name) data.playlists.push({ name, songs: firstSong ? [firstSong] : [] });
  persist();
  render();
}

// ---------- SỰ KIỆN (event delegation: một hàm xử lý mọi nút) ----------
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-tag],[data-view],[data-play],[data-like],[data-new],[data-start],[data-delete],[data-remove]");
  if (!el) return;
  const d = el.dataset;

  if ("tag" in d) {
    tag = d.tag;
    if (view !== "discover") view = "home";
    render();
  }
  else if (d.view) { view = d.view; tag = ""; $("#search").value = ""; render(); }
  else if (d.play) {
    // Bài không thuộc danh sách đang phát thì quay về danh sách đầy đủ
    if (!queue.includes(Number(d.play))) queue = SONGS.map(s => s.id);
    toggle(Number(d.play));
  }
  else if (d.like) toggleLike(Number(d.like));
  else if ("new" in d) createPlaylist();
  else if (d.start) {
    const songs = data.playlists[d.start].songs;
    if (songs.length) { queue = [...songs]; playSong(queue[0]); }
  }
  else if (d.delete) {
    if (confirm("Xóa playlist này?")) { data.playlists.splice(d.delete, 1); persist(); render(); }
  }
  else if (d.remove) {
    const [i, id] = d.remove.split(":").map(Number);
    data.playlists[i].songs = data.playlists[i].songs.filter(x => x !== id);
    queue = queue.filter(x => x !== id);
    if (!queue.length) queue = SONGS.map(s => s.id);
    persist(); render();
  }
});

document.addEventListener("change", (e) => {
  const { add } = e.target.dataset;
  const choice = e.target.value;
  if (!add || !choice) return;
  if (choice === "new") return createPlaylist(Number(add));
  const songs = data.playlists[choice].songs;
  if (!songs.includes(Number(add))) songs.push(Number(add));
  persist();
  render();
});

$("#search").oninput = render;
$("#play").onclick = () => toggle(currentId);
$("#prev").onclick = () => move(-1);
$("#next").onclick = () => move(1);

if (user) {
  $("#user-name").textContent = user;
  render();
}
