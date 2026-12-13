(function () {
  try {
    var saved = localStorage.getItem("agm_lab_theme");
    if (saved === "dark" || saved === "light") {
      document.documentElement.setAttribute("data-theme", saved);
      var meta = document.getElementById("themeColorMeta");
      if (meta) meta.setAttribute("content", saved === "dark" ? "#0C0D11" : "#F8F7F4");
    }
  } catch (_) {}
})();
