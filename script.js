const input = document.getElementById("urlInput");
const result = document.getElementById("result");
const toast = document.getElementById("toast");
const progress = document.getElementById("progressBar");
const toggle = document.getElementById("themeToggle");

/* =========================
   THEME SYSTEM
========================= */
if(localStorage.getItem("theme") === "light"){
  document.body.classList.add("light");
  toggle.checked = true;
}

toggle.addEventListener("change", () => {
  document.body.classList.toggle("light");
  localStorage.setItem("theme", toggle.checked ? "light" : "dark");
});

/* =========================
   TOAST
========================= */
function showToast(msg){
  toast.innerText = msg;
  toast.style.display = "block";
  setTimeout(()=> toast.style.display="none", 2000);
}

/* =========================
   VALIDATION
========================= */
function isValidURL(str) {
  try {
    new URL(str);
    return true;
  } catch {
    return false;
  }
}

/* =========================
   DETECTION
========================= */
function detectType(url){
  if(url.includes("youtube.com") || url.includes("youtu.be")) return "youtube";
  if(url.includes("tiktok.com")) return "tiktok";
  if(url.includes("spotify.com")) return "spotify";
  if(url.match(/\.(mp3|mp4|jpg|png|gif)$/)) return "file";
  return "unknown";
}

/* =========================
   MAIN FUNCTION
========================= */
function processURL(){
  const url = input.value.trim();

  if(!isValidURL(url)){
    showToast("Invalid URL!");
    return;
  }

  progress.style.width = "100%";

  const type = detectType(url);

  let content = `<div class="card">`;

  if(type === "youtube"){
    content += `
      <h3>YouTube Preview</h3>
      <iframe width="100%" height="200"
      src="${url.replace("watch?v=", "embed/")}"
      frameborder="0"></iframe>
    `;
  }

  else if(type === "tiktok"){
    content += `
      <h3>TikTok Preview</h3>
      <iframe src="${url}" width="100%" height="200"></iframe>
    `;
  }

  else if(type === "spotify"){
    content += `
      <h3>Spotify Preview</h3>
      <iframe src="${url.replace("open.spotify.com", "open.spotify.com/embed")}"
      width="100%" height="200"></iframe>
    `;
  }

  else if(type === "file"){
    content += `
      <h3>Direct File</h3>
      <a href="${url}" download>
        <button>Download</button>
      </a>
    `;
  }

  else {
    content += `<p>Unsupported link</p>`;
  }

  content += `
    <br><br>
    <button onclick="copyLink('${url}')">Copy Link</button>
  </div>`;

  result.innerHTML = content;

  showToast("Processed successfully!");
  progress.style.width = "0%";
}

/* =========================
   COPY LINK
========================= */
function copyLink(url){
  navigator.clipboard.writeText(url);
  showToast("Link copied!");
}