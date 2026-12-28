// ĐĂNG NHẬP DEMO: tài khoản lưu trong localStorage của trình duyệt.
// Lưu ý: web thật phải kiểm tra mật khẩu ở máy chủ (backend).
const $ = (selector) => document.querySelector(selector);
const load = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
};
const save = (key, value) => localStorage.setItem(key, JSON.stringify(value));

// Băm mật khẩu bằng SHA-256, không lưu mật khẩu dạng chữ thường
async function hash(text) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(bytes)].map(b => b.toString(16).padStart(2, "0")).join("");
}

let registerMode = false;

$("#toggle-mode").onclick = () => {
  registerMode = !registerMode;
  $("#login-title").textContent = $("#login-submit").textContent = registerMode ? "Đăng ký" : "Đăng nhập";
  $("#toggle-mode").textContent = registerMode ? "Đã có tài khoản? Đăng nhập" : "Chưa có tài khoản? Đăng ký";
  $("#login-error").textContent = "";
};

$("#login-form").onsubmit = async (event) => {
  event.preventDefault();
  const name = $("#username").value.trim().toLowerCase();
  const password = await hash($("#password").value);
  const users = load("sw_users", {});
  if (!users.demo) users.demo = await hash("123456");

  if (name.length < 3) return $("#login-error").textContent = "Tên đăng nhập từ 3 ký tự.";
  if (registerMode) {
    if (Object.hasOwn(users, name)) return $("#login-error").textContent = "Tên này đã tồn tại.";
    users[name] = password;
  } else if (!Object.hasOwn(users, name) || users[name] !== password) {
    return $("#login-error").textContent = "Sai tên đăng nhập hoặc mật khẩu.";
  }
  save("sw_users", users);
  save("sw_session", name);
  location.reload();
};

$("#logout").onclick = () => {
  localStorage.removeItem("sw_session");
  location.reload();
};
