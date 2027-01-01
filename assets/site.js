(function () {
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  var menu = document.querySelector(".menu-btn"), side = document.querySelector(".side");
  if (menu && side) menu.addEventListener("click", function () {
    var open = side.classList.toggle("open");
    menu.setAttribute("aria-expanded", open ? "true" : "false");
  });

  var demos = document.querySelectorAll(".demo video");
  demos.forEach(function (video) {
    video.addEventListener("play", function () {
      demos.forEach(function (other) { if (video !== other) other.pause(); });
    });
  });

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        var ok = document.execCommand("copy");
        document.body.removeChild(area);
        if (ok) resolve(); else reject(new Error("Copy failed"));
      } catch (err) {
        reject(err);
      }
    });
  }

  document.querySelectorAll(".copy-btn[data-copy]").forEach(function (btn) {
    var label = btn.textContent;
    var timer;
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      if (!text) return;
      copyText(text).then(function () {
        btn.textContent = "Copied";
        btn.classList.add("copied");
        clearTimeout(timer);
        timer = setTimeout(function () {
          btn.textContent = label;
          btn.classList.remove("copied");
        }, 2000);
      }).catch(function () {});
    });
  });

  var meta = document.getElementById("dl-meta");
  if (!meta) return;
  fetch("https://api.github.com/repos/sushant24-ai/sushbot-site/releases/latest", { headers: { Accept: "application/vnd.github+json" } })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (rel) {
      if (!rel || !rel.assets) return;
      var exe = rel.assets.find(function (a) { return a.name === "SushBot-setup.exe"; });
      if (exe && meta) meta.textContent = "Version " + String(rel.tag_name).replace(/^v/, "") + " · Windows x64 · " + Math.round(exe.size / 1000000) + " MB";
    })
    .catch(function () {});
})();
