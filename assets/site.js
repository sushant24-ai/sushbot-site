(function () {
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  var menu = document.querySelector(".menu-btn"), side = document.querySelector(".side");
  if (menu && side) menu.addEventListener("click", function () {
    var open = side.classList.toggle("open");
    menu.setAttribute("aria-expanded", open ? "true" : "false");
  });

  var meta = document.getElementById("dl-meta");
  if (!meta && !document.getElementById("dl-zip")) return;
  fetch("https://api.github.com/repos/sushant24-ai/sushbot-site/releases/latest", { headers: { Accept: "application/vnd.github+json" } })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (rel) {
      if (!rel || !rel.assets) return;
      var exe = rel.assets.find(function (a) { return a.name === "SushBot-setup.exe"; });
      var zip = rel.assets.find(function (a) { return /\.zip$/.test(a.name); });
      if (exe && meta) meta.textContent = "Version " + String(rel.tag_name).replace(/^v/, "") + " · Windows 10 or later · " + Math.round(exe.size / 1048576) + " MB · free";
      var z = document.getElementById("dl-zip");
      if (zip && z) z.href = zip.browser_download_url;
    })
    .catch(function () {});
})();
