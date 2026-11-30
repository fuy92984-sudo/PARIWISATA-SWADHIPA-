(function () {
  "use strict";

  var pairs = window.EL_TRANSLATION_PAIRS;
  if (!Array.isArray(pairs)) {
    throw new Error("Explore Lampung translations did not load.");
  }

  var translations = {
    en: Object.create(null),
    id: Object.create(null),
  };
  pairs.forEach(function (pair) {
    if (
      !Array.isArray(pair) ||
      pair.length !== 2 ||
      typeof pair[0] !== "string" ||
      typeof pair[1] !== "string"
    ) {
      throw new Error("A language translation pair is invalid.");
    }
    translations.en[pair[0]] = pair[1];
    translations.id[pair[1]] = pair[0];
  });

  var storageKey = "jelajah-lampung:language";
  var locale = document.documentElement.lang === "id" ? "id" : "en";
  var storageError = null;
  try {
    var savedLocale = window.localStorage.getItem(storageKey);
    if (savedLocale === "id" || savedLocale === "en") {
      locale = savedLocale;
    } else if (savedLocale !== null) {
      storageError = new Error("The saved language preference is invalid.");
    }
  } catch (error) {
    storageError = error;
  }
  document.documentElement.lang = locale;
  window.EL_I18N = {
    getLocale: function () {
      return locale;
    },
    translate: function (value) {
      return translations[locale][String(value)] || value;
    },
  };

  var textSources = new WeakMap();
  var appliedText = new WeakMap();
  var attributeSources = new WeakMap();
  var appliedAttributes = new WeakMap();

  function localizeText(node) {
    var current = node.nodeValue;
    var source = textSources.get(node);
    var applied = appliedText.get(node);
    if (source === undefined || (applied !== undefined && current !== applied)) {
      source = current;
      textSources.set(node, source);
    }

    var parts = source.match(/^(\s*)([\s\S]*?)(\s*)$/);
    var translated = parts && translations[locale][parts[2]];
    var result = translated ? parts[1] + translated + parts[3] : source;
    appliedText.set(node, result);
    if (current !== result) node.nodeValue = result;
  }

  function localizeAttribute(element, name) {
    var current = element.getAttribute(name);
    if (current === null) return;

    var sources = attributeSources.get(element);
    if (!sources) {
      sources = Object.create(null);
      attributeSources.set(element, sources);
    }
    var applied = appliedAttributes.get(element);
    if (!applied) {
      applied = Object.create(null);
      appliedAttributes.set(element, applied);
    }
    if (sources[name] === undefined || (applied[name] !== undefined && current !== applied[name])) {
      sources[name] = current;
    }

    var result = translations[locale][sources[name]] || sources[name];
    applied[name] = result;
    if (current !== result) element.setAttribute(name, result);
  }

  var translatableAttributes = [
    "alt",
    "title",
    "placeholder",
    "aria-label",
    "aria-description",
    "aria-placeholder",
    "aria-valuetext",
    "content",
  ];

  function localizeElement(element) {
    if (element.nodeType !== Node.ELEMENT_NODE) return;
    if (element.matches("script, style, noscript")) return;
    translatableAttributes.forEach(function (name) {
      localizeAttribute(element, name);
    });

    var child = element.firstChild;
    while (child) {
      if (child.nodeType === Node.TEXT_NODE) {
        localizeText(child);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        localizeElement(child);
      }
      child = child.nextSibling;
    }
  }

  function updateLanguageControl(control) {
    control.setAttribute("aria-label", locale === "id" ? "Pilih bahasa" : "Choose language");
    control.querySelector('[data-language="id"]').setAttribute("aria-label", "Bahasa Indonesia");
    control.querySelector('[data-language="en"]').setAttribute("aria-label", "English");
    control.querySelectorAll("button").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.dataset.language === locale));
    });
  }

  function setStatus(control, message) {
    var status = control.querySelector(".language-switch__status");
    status.textContent = message;
    status.hidden = !message;
  }

  function applyLocale(control) {
    document.documentElement.lang = locale;
    localizeElement(document.documentElement);
    updateLanguageControl(control);
  }

  function setLocale(nextLocale, control) {
    if (nextLocale !== "id" && nextLocale !== "en") {
      throw new Error("Unsupported language requested: " + nextLocale);
    }
    if (nextLocale !== locale) {
      locale = nextLocale;
      applyLocale(control);
      window.dispatchEvent(new CustomEvent("el-languagechange", { detail: { locale: locale } }));
    }
    try {
      window.localStorage.setItem(storageKey, locale);
      setStatus(control, "");
    } catch (error) {
      console.error("Could not save the language preference.", error);
      setStatus(
        control,
        locale === "id"
          ? "Bahasa berubah, tetapi pilihan tidak dapat disimpan di browser ini."
          : "Language changed, but this browser could not save your preference."
      );
    }
  }

  function createLanguageControl() {
    var header = document.querySelector(".platform-header, .destination-header__inner");
    if (!header || header.querySelector(".language-switch")) return null;

    var control = document.createElement("div");
    control.className = "language-switch";
    control.setAttribute("role", "group");
    control.innerHTML =
      '<button type="button" data-language="id" lang="id">ID</button>' +
      '<button type="button" data-language="en" lang="en">EN</button>' +
      '<span class="language-switch__status" role="status" aria-live="polite" hidden></span>';

    var headerAction = header.querySelector(".header-action");
    if (headerAction) {
      header.insertBefore(control, headerAction);
    } else {
      header.appendChild(control);
    }

    control.querySelectorAll("button").forEach(function (button) {
      button.addEventListener("click", function () {
        setLocale(button.dataset.language, control);
      });
    });

    updateLanguageControl(control);
    return control;
  }

  document.addEventListener("DOMContentLoaded", function () {
    var control = createLanguageControl();
    if (!control) {
      throw new Error("The Explore Lampung language control has no header.");
    }

    applyLocale(control);
    if (storageError) {
      console.error("Could not read the saved language preference.", storageError);
      setStatus(
        control,
        locale === "id"
          ? "Pilihan bahasa sebelumnya tidak dapat dibaca; bahasa halaman digunakan."
          : "The saved language preference could not be read; this page's language is used."
      );
    }

    var observer = new MutationObserver(function (records) {
      records.forEach(function (record) {
        if (record.type === "characterData") {
          localizeText(record.target);
        } else if (record.type === "attributes") {
          localizeAttribute(record.target, record.attributeName);
        } else {
          Array.prototype.forEach.call(record.addedNodes, function (node) {
            if (node.nodeType === Node.TEXT_NODE) {
              localizeText(node);
            } else if (node.nodeType === Node.ELEMENT_NODE) {
              localizeElement(node);
            }
          });
        }
      });
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: translatableAttributes,
      characterData: true,
      childList: true,
      subtree: true,
    });
  });
})();
