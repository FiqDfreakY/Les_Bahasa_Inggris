/* English Study Club - pengaturan dan kartu video */
/* Edit this block only. */
var CONFIG = {
  waNumber: "6287700700744",             // nomor WhatsApp, awali dengan 62 tanpa tanda +
  waText: "Halo, aku mau tanya tentang English Study Club.",
  embed: false,                          // true = video diputar langsung di halaman (untuk web yang di-host sendiri)
  videos: [                              // isi id dengan kode video YouTube, contoh: "dQw4w9WgXcQ"
    { id: "", title: "Profil English Study Club" },
    { id: "", title: "Suasana kelas" },
    { id: "", title: "Cerita belajar" }
  ]
};

(function () {
  var waUrl = "https://wa.me/" + CONFIG.waNumber + "?text=" + encodeURIComponent(CONFIG.waText);
  document.querySelectorAll("[data-wa]").forEach(function (a) { a.href = waUrl; });
  var local = "0" + CONFIG.waNumber.replace(/^62/, "");
  document.querySelectorAll("[data-wa-number]").forEach(function (s) { s.textContent = local; });

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  var grid = document.getElementById("videoGrid");
  CONFIG.videos.forEach(function (v, i) {
    var cls = "vcard" + (i === 0 ? " featured" : "");
    var inner = '<span class="play" aria-hidden="true"></span><span class="vmeta"><span class="vtitle">' + esc(v.title) + "</span>";
    var el;
    if (!v.id) {
      el = document.createElement("div");
      el.className = cls + " soon";
      el.innerHTML = inner + '<span class="vbadge">Video menyusul</span></span>';
    } else if (CONFIG.embed) {
      el = document.createElement("button");
      el.type = "button";
      el.className = cls;
      el.setAttribute("aria-label", "Putar video: " + v.title);
      el.innerHTML = inner + "</span>";
      el.addEventListener("click", function () {
        var f = document.createElement("iframe");
        f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(v.id) + "?autoplay=1&rel=0";
        f.title = v.title;
        f.allow = "autoplay; encrypted-media; picture-in-picture";
        f.allowFullscreen = true;
        el.innerHTML = "";
        el.appendChild(f);
      }, { once: true });
    } else {
      el = document.createElement("a");
      el.className = cls;
      el.href = "https://www.youtube.com/watch?v=" + encodeURIComponent(v.id);
      el.target = "_blank";
      el.rel = "noopener";
      el.innerHTML = inner + '<span class="vbadge">Buka di YouTube</span></span>';
    }
    grid.appendChild(el);
  });
})();
