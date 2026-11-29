// Publish: saves edits from the Essay and Visual research pages straight to GitHub.
// The site is served by GitHub Pages from this repository, so a publish goes live
// about a minute later. The GitHub token is kept only in this browser (localStorage).
window.Publish = (() => {
  const REPO = "jenniferlong568/Speaking";
  const BRANCH = "main";
  const KEY = "github-publish-token";
  const API = `https://api.github.com/repos/${REPO}/contents/`;

  const getStored = () => { try { return localStorage.getItem(KEY) || ""; } catch (e) { return ""; } };
  function token() {
    let t = getStored();
    if (t) return t;
    t = (prompt(
      "Paste your GitHub token to publish.\n\n" +
      "Make one at github.com → Settings → Developer settings → Fine-grained tokens: " +
      "only the Speaking repository, with Contents set to Read and write.\n\n" +
      "It's kept only in this browser.") || "").trim();
    if (t) { try { localStorage.setItem(KEY, t); } catch (e) {} }
    return t;
  }
  function forget() { try { localStorage.removeItem(KEY); } catch (e) {} }

  const headers = t => ({ Authorization: "Bearer " + t, Accept: "application/vnd.github+json" });
  const toB64 = text => btoa(unescape(encodeURIComponent(text)));
  const fromB64 = b64 => decodeURIComponent(escape(atob(b64.replace(/\n/g, ""))));
  const bytesToB64 = async blob => {
    const buf = new Uint8Array(await blob.arrayBuffer());
    let s = ""; for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
    return btoa(s);
  };

  async function call(path, opts = {}) {
    const t = token();
    if (!t) throw new Error("No token, so nothing was published.");
    const r = await fetch(API + path.split("/").map(encodeURIComponent).join("/") + (opts.method ? "" : `?ref=${BRANCH}&t=${Date.now()}`),
      { ...opts, headers: { ...headers(t), ...(opts.headers || {}) } });
    if (r.status === 401 || r.status === 403) { forget(); throw new Error("GitHub didn't accept the token. Check it can write to the Speaking repository, then try again."); }
    if (r.status === 404 && !opts.method) return null;
    if (!r.ok) throw new Error("GitHub said: " + r.status + " " + (await r.text()).slice(0, 200));
    return r.json();
  }

  // Read a file from the repository: { text, sha } (null if it doesn't exist yet)
  async function read(path) {
    const j = await call(path);
    return j ? { text: fromB64(j.content), sha: j.sha } : null;
  }

  // Write a file (text, or a Blob for images). Creates a commit on main.
  async function write(path, content, message) {
    const cur = await call(path);
    const body = {
      message, branch: BRANCH,
      content: typeof content === "string" ? toB64(content) : await bytesToB64(content),
    };
    if (cur && cur.sha) body.sha = cur.sha;
    return call(path, { method: "PUT", body: JSON.stringify(body), headers: { "Content-Type": "application/json" } });
  }

  // A small status note in the corner of the page
  function status(msg, kind) {
    let el = document.getElementById("publish-status");
    if (!el) {
      el = document.createElement("div");
      el.id = "publish-status";
      el.style.cssText = "position:fixed;right:16px;top:72px;z-index:60;max-width:340px;padding:10px 14px;border-radius:8px;font:14px/1.4 Geist,system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.15)";
      document.body.appendChild(el);
    }
    el.style.background = kind === "error" ? "#000" : "#fff";
    el.style.color = kind === "error" ? "#fff" : "#000";
    el.style.border = "1px solid #000";
    el.textContent = msg;
    el.style.display = "block";
    clearTimeout(el._t);
    if (kind === "done") el._t = setTimeout(() => { el.style.display = "none"; }, 9000);
  }

  const isLocal = () => location.protocol === "file:";

  return { read, write, status, forget, isLocal, hasToken: () => !!getStored() };
})();
