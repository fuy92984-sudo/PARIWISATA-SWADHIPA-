(function () {
  "use strict";

  var data = window.EL_PLATFORM_DATA;
  if (!data) throw new Error("Explore Lampung platform data did not load.");

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function setStatus(element, message, isError) {
    if (!element) return;
    element.textContent = message;
    element.classList.toggle("is-error", Boolean(isError));
  }

  function getDestination(id) {
    return data.destinations.find(function (item) { return item.id === id; });
  }

  function safeRead(key, fallback, status) {
    try {
      var value = window.localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      setStatus(status, "Data tersimpan tidak dapat dibaca di browser ini.", true);
      return fallback;
    }
  }

  function safeWrite(key, value, status) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      setStatus(status, "Tersimpan di browser ini.", false);
      return true;
    } catch (error) {
      setStatus(status, "Penyimpanan gagal. Periksa ruang browser atau ukuran foto.", true);
      return false;
    }
  }

  function initHeader() {
    var header = document.querySelector(".platform-header");
    if (!header) return;
    var hero = document.querySelector(".home-hero");

    function updateScrollState() {
      var scrollTop = window.scrollY || document.documentElement.scrollTop;
      header.classList.toggle("is-scrolled", scrollTop > 24);
      header.classList.toggle(
        "is-over-hero",
        Boolean(hero && hero.getBoundingClientRect().bottom > header.getBoundingClientRect().bottom)
      );
    }

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
  }

  window.EL_PLATFORM = {
    data: data,
    escapeHtml: escapeHtml,
    getDestination: getDestination,
    initHeader: initHeader,
    safeRead: safeRead,
    safeWrite: safeWrite,
    setStatus: setStatus,
  };
})();
