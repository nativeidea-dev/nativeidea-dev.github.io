(function () {
  var root = document.documentElement;
  var shotImg = document.getElementById("hero-screenshot");
  var toggleBtn = document.getElementById("theme-toggle");
  var darkTab = document.getElementById("tab-dark");
  var lightTab = document.getElementById("tab-light");

  function getInitialTheme() {
    var params = new URLSearchParams(window.location.search);
    var q = params.get("theme");
    if (q === "dark" || q === "light") return q;
    try {
      var saved = localStorage.getItem("nativeidea-theme");
      if (saved === "dark" || saved === "light") return saved;
    } catch (_) {}
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
      return "light";
    }
    return "dark";
  }

  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    if (shotImg) {
      var nextSrc = theme === "light" ? shotImg.getAttribute("data-light-src") : shotImg.getAttribute("data-dark-src");
      if (nextSrc && shotImg.getAttribute("src") !== nextSrc) {
        shotImg.setAttribute("src", nextSrc);
      }
    }
    if (darkTab) darkTab.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    if (lightTab) lightTab.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
    if (toggleBtn) {
      var darkLabel = toggleBtn.getAttribute("data-label-dark") || "Dark";
      var lightLabel = toggleBtn.getAttribute("data-label-light") || "Light";
      toggleBtn.textContent = theme === "dark" ? lightLabel : darkLabel;
      toggleBtn.setAttribute("aria-label", theme === "dark" ? lightLabel : darkLabel);
    }
    if (persist) {
      try { localStorage.setItem("nativeidea-theme", theme); } catch (_) {}
    }
  }

  applyTheme(getInitialTheme(), false);

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      var cur = root.getAttribute("data-theme") === "light" ? "light" : "dark";
      applyTheme(cur === "dark" ? "light" : "dark", true);
    });
  }
  if (darkTab) {
    darkTab.addEventListener("click", function () { applyTheme("dark", true); });
  }
  if (lightTab) {
    lightTab.addEventListener("click", function () { applyTheme("light", true); });
  }

  var copyBtn = document.getElementById("copy-brew");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var cmd = copyBtn.getAttribute("data-copy") || "brew install --cask nativeidea-dev/tap/nativeidea";
      var copiedLabel = copyBtn.getAttribute("data-copied") || "Copied";
      var defaultLabel = copyBtn.getAttribute("data-default") || "Copy";
      var done = function () {
        copyBtn.textContent = copiedLabel;
        window.setTimeout(function () { copyBtn.textContent = defaultLabel; }, 1800);
      };
      var fallbackCopy = function () {
        var ta = document.createElement("textarea");
        ta.value = cmd;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try {
          ok = Boolean(document.execCommand("copy"));
        } catch (_) {
          ok = false;
        }
        document.body.removeChild(ta);
        if (ok) done();
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(cmd).then(done, fallbackCopy);
      } else {
        fallbackCopy();
      }
    });
  }
})();
