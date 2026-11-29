(function () {
  "use strict";

  var data = window.EL_PLATFORM_DATA;
  if (!data) throw new Error("Explore Lampung platform data did not load.");

  var root = document.querySelector("[data-page]");
  if (!root) return;
  var page = root.dataset.page;
  var tripKey = "explore-lampung:journey:v1";
  var passportKey = "explore-lampung:passport:v1";
  var trip = null;
  var passport = { name: "", visits: [] };
  var activeCategory = "All";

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

  function localDestinationHref(item) {
    return "../destinations/" + item.slug + ".html";
  }

  function destinationHref(item) {
    return page === "home" ? item.href : "../" + item.href;
  }

  function renderDestinationCard(item, compact) {
    var href = destinationHref(item);
    var image = page === "home" ? item.image : "../" + item.image;
    return (
      '<article class="destination-card' + (compact ? " destination-card--compact" : "") + '">' +
        '<a class="destination-card__image" href="' + escapeHtml(href) + '">' +
          '<img src="' + escapeHtml(image) + '" width="900" height="650" alt="' + escapeHtml(item.alt) + '"' +
            (compact ? ' loading="lazy"' : ' fetchpriority="high"') + ' decoding="async">' +
        '</a>' +
        '<div class="destination-card__body">' +
          '<p class="eyebrow">' + escapeHtml(item.category) + '</p>' +
          '<h3><a href="' + escapeHtml(href) + '">' + escapeHtml(item.name) + '</a></h3>' +
          '<p class="destination-card__location">' + escapeHtml(item.location) + ', Lampung</p>' +
          '<a class="text-link" href="' + escapeHtml(href) + '">Open destination guide</a>' +
        '</div>' +
      '</article>'
    );
  }

  function initHomeCarousel() {
    var hero = document.querySelector(".home-hero");
    var images = hero ? hero.querySelectorAll(".home-hero__image") : [];
    var caption = hero && hero.querySelector(".home-hero__caption");
    var indexLabel = caption && caption.querySelector(".home-hero__caption-index");
    var nameLabel = caption && caption.querySelector("strong");
    var locationLabel = caption && caption.querySelector(".home-hero__caption-location");
    var destinations = data.destinations;
    var currentIndex = destinations.findIndex(function (item) { return item.id === "pahawang"; });
    var activeLayer = Array.prototype.findIndex.call(images, function (image) {
      return image.classList.contains("is-active");
    });

    if (
      images.length !== 2 ||
      !caption ||
      !indexLabel ||
      !nameLabel ||
      !locationLabel ||
      destinations.length < 2 ||
      currentIndex < 0
    ) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    if (activeLayer < 0) activeLayer = 0;

    var timer = 0;

    function scheduleAdvance() {
      window.clearTimeout(timer);
      if (!document.hidden) {
        timer = window.setTimeout(advance, 7000);
      }
    }

    function advance() {
      timer = 0;
      if (document.hidden) return;

      var nextIndex = (currentIndex + 1) % destinations.length;
      var destination = destinations[nextIndex];
      var preload = new Image();

      preload.onload = function () {
        if (document.hidden) {
          scheduleAdvance();
          return;
        }

        var outgoing = images[activeLayer];
        var incomingLayer = activeLayer === 0 ? 1 : 0;
        var incoming = images[incomingLayer];
        incoming.src = preload.src;
        incoming.alt = destination.alt;
        incoming.removeAttribute("aria-hidden");

        window.requestAnimationFrame(function () {
          if (document.hidden) {
            scheduleAdvance();
            return;
          }

          incoming.classList.add("is-active");
          outgoing.classList.remove("is-active");
          outgoing.alt = "";
          outgoing.setAttribute("aria-hidden", "true");
          activeLayer = incomingLayer;
          currentIndex = nextIndex;
          caption.href = destination.href;
          indexLabel.textContent =
            String(nextIndex + 1).padStart(2, "0") +
            " / " +
            String(destinations.length).padStart(2, "0") +
            " · FEATURED PLACE";
          nameLabel.textContent = destination.name;
          locationLabel.textContent = /lampung/i.test(destination.location)
            ? destination.location
            : destination.location + ", Lampung";
          scheduleAdvance();
        });
      };

      preload.onerror = function () {
        console.error("Could not load destination image: " + destination.image);
        currentIndex = nextIndex;
        scheduleAdvance();
      };
      preload.src = destination.image;
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        window.clearTimeout(timer);
        timer = 0;
      } else {
        scheduleAdvance();
      }
    });

    scheduleAdvance();
  }

  function initHome() {
    var form = document.getElementById("home-search");
    if (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        var query = new FormData(form).get("q");
        window.location.href = "explore/index.html?q=" + encodeURIComponent(String(query || "").trim());
      });
    }

    var featured = document.getElementById("home-featured");
    var pahawang = getDestination("pahawang");
    if (featured && pahawang) featured.innerHTML = renderDestinationCard(pahawang, false);
    initHomeCarousel();

    var trending = document.getElementById("home-trending");
    if (trending) {
      trending.innerHTML = ["kiluan", "way-kambas", "siger"]
        .map(function (id) { return renderDestinationCard(getDestination(id), true); })
        .join("");
    }
  }

  function initExplore() {
    var search = document.getElementById("explore-search");
    var grid = document.getElementById("explore-grid");
    var result = document.getElementById("explore-result");
    var filters = document.getElementById("explore-filters");
    var map = document.getElementById("explore-map");
    var mapLabel = document.getElementById("map-selected");
    var mapLink = document.getElementById("map-open");

    function render() {
      var query = search ? search.value.trim().toLocaleLowerCase() : "";
      var found = data.destinations.filter(function (item) {
        var matchesCategory = activeCategory === "All" ||
          item.category === activeCategory ||
          (activeCategory === "Food & Gastronomy" && item.experiences.indexOf("food") !== -1) ||
          (activeCategory === "Family Travel" && item.experiences.indexOf("family") !== -1);
        var text = (item.name + " " + item.location + " " + item.category).toLocaleLowerCase();
        return matchesCategory && text.indexOf(query) !== -1;
      });
      if (grid) {
        grid.innerHTML = found.length
          ? found.map(function (item) { return renderDestinationCard(item, true); }).join("")
          : '<p class="empty-state">No destinations match that search. Try another name or category.</p>';
      }
      if (result) result.textContent = found.length + (found.length === 1 ? " destination" : " destinations");
    }

    if (filters) {
      filters.addEventListener("click", function (event) {
        var button = event.target.closest("[data-category]");
        if (!button) return;
        activeCategory = button.dataset.category;
        Array.prototype.forEach.call(filters.querySelectorAll("[data-category]"), function (item) {
          var selected = item === button;
          item.setAttribute("aria-pressed", selected ? "true" : "false");
        });
        render();
      });
    }
    if (search) {
      search.value = new URLSearchParams(window.location.search).get("q") || "";
      search.addEventListener("input", render);
    }
    if (grid && map) {
      grid.addEventListener("click", function (event) {
        var anchor = event.target.closest("a[href]");
        if (!anchor) return;
        var card = anchor.closest(".destination-card");
        if (!card) return;
        var selected = data.destinations.find(function (item) {
          return card.querySelector("h3").textContent === item.name;
        });
        if (selected) updateMap(selected);
      });
    }

    function updateMap(item) {
      var query = encodeURIComponent(item.name + ", " + item.location + ", Lampung");
      if (map) map.src = "https://maps.google.com/maps?q=" + query + "&output=embed";
      if (map) map.title = "Map location for " + item.name;
      if (mapLabel) mapLabel.textContent = item.name + ", " + item.location;
      if (mapLink) mapLink.href = "https://www.google.com/maps/search/?api=1&query=" + query;
      if (markers) {
        Array.prototype.forEach.call(markers.querySelectorAll("[data-map-id]"), function (button) {
          button.setAttribute("aria-pressed", button.dataset.mapId === item.id ? "true" : "false");
        });
      }
    }

    var markers = document.getElementById("map-markers");
    if (markers) {
      markers.addEventListener("click", function (event) {
        var button = event.target.closest("[data-map-id]");
        if (!button) return;
        var item = getDestination(button.dataset.mapId);
        if (item) updateMap(item);
      });
    }
    updateMap(getDestination("pahawang"));
    render();
  }

  function experienceFor(id) {
    return data.experiences.find(function (item) { return item.id === id; });
  }

  function durationDays(value) {
    if (value === "custom") {
      var custom = Number(document.getElementById("custom-days").value);
      return Math.max(1, Math.min(14, Math.floor(custom || 1)));
    }
    return Number(value) || 1;
  }

  function startTripBuilder() {
    var steps = Array.prototype.slice.call(document.querySelectorAll("[data-wizard-step]"));
    var progress = document.getElementById("wizard-progress");
    var current = 1;

    function showStep(next) {
      current = next;
      steps.forEach(function (step) {
        var visible = Number(step.dataset.wizardStep) === current;
        step.hidden = !visible;
        step.setAttribute("aria-hidden", visible ? "false" : "true");
      });
      if (progress) {
        progress.textContent = "Step " + current + " of 4";
        progress.setAttribute("aria-valuenow", String(current));
      }
      root.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    root.addEventListener("click", function (event) {
      var next = event.target.closest("[data-wizard-next]");
      var back = event.target.closest("[data-wizard-back]");
      if (next) {
        if (current === 1 && !document.querySelector('input[name="experience"]:checked')) {
          setStatus(document.getElementById("wizard-status"), "Choose an experience to continue.", true);
          return;
        }
        if (current === 2 && !document.querySelector('input[name="duration"]:checked')) {
          setStatus(document.getElementById("wizard-status"), "Choose a trip duration to continue.", true);
          return;
        }
        setStatus(document.getElementById("wizard-status"), "", false);
        showStep(Math.min(4, current + 1));
        return;
      }
      if (back) showStep(Math.max(1, current - 1));
    });

    showStep(1);
    Array.prototype.forEach.call(document.querySelectorAll('input[name="duration"]'), function (radio) {
      radio.addEventListener("change", function () {
        document.getElementById("custom-days").disabled = !document.querySelector('input[name="duration"][value="custom"]').checked;
      });
    });
  }

  function makeTrip() {
    var experienceId = document.querySelector('input[name="experience"]:checked').value;
    var durationValue = document.querySelector('input[name="duration"]:checked').value;
    var days = durationDays(durationValue);
    var favoriteIds = Array.prototype.map.call(
      document.querySelectorAll('input[name="favorites"]:checked'),
      function (input) { return input.value; }
    );
    var matches = data.destinations.filter(function (item) {
      return item.experiences.indexOf(experienceId) !== -1 || favoriteIds.indexOf(item.id) !== -1;
    });
    matches.sort(function (a, b) {
      var aFavorite = favoriteIds.indexOf(a.id) !== -1 ? 1 : 0;
      var bFavorite = favoriteIds.indexOf(b.id) !== -1 ? 1 : 0;
      return bFavorite - aFavorite;
    });
    var stops = matches.slice(0, Math.min(days * 2, matches.length));
    if (stops.length === 0) stops = data.destinations.slice(0, 1);
    var daysData = Array.from({ length: days }, function () { return { stops: [], note: "" }; });
    stops.forEach(function (item, index) {
      daysData[index % days].stops.push(item.id);
    });
    trip = {
      id: String(Date.now()),
      experience: experienceId,
      experienceLabel: experienceFor(experienceId).label,
      duration: days,
      departure: document.getElementById("departure").value.trim(),
      people: Math.floor(Math.max(1, Math.min(20, Number(document.getElementById("people").value) || 1))),
      transport: document.getElementById("transport").value,
      budget: document.getElementById("budget").value.trim(),
      days: daysData,
    };
    renderTrip();
    document.getElementById("itinerary-result").hidden = false;
    document.getElementById("itinerary-result").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderTrip() {
    var result = document.getElementById("itinerary-days");
    if (!result || !trip) return;
    var options = data.destinations.map(function (item) {
      return '<option value="' + escapeHtml(item.id) + '">' + escapeHtml(item.name) + '</option>';
    }).join("");
    result.innerHTML = trip.days.map(function (day, dayIndex) {
      var rows = day.stops.map(function (id, stopIndex) {
        var item = getDestination(id);
        if (!item) return "";
        var activity = item.activities && item.activities[0];
        return (
          '<li class="itinerary-stop" data-stop-id="' + escapeHtml(id) + '">' +
            '<span class="itinerary-stop__number">' + (stopIndex + 1) + '</span>' +
            '<div class="itinerary-stop__content">' +
              '<a href="' + escapeHtml(localDestinationHref(item)) + '"><strong>' + escapeHtml(item.name) + '</strong></a>' +
              '<span>' + escapeHtml(item.location) + ' · ' + escapeHtml(item.category) + '</span>' +
              (activity ? '<span>Activity idea: ' + escapeHtml(activity.title) + '</span>' : "") +
              '<span>Visit duration: not available</span>' +
              '<div class="itinerary-stop__actions">' +
                '<button type="button" data-move="up" data-day="' + dayIndex + '" data-index="' + stopIndex + '" aria-label="Move ' + escapeHtml(item.name) + ' earlier"' + (stopIndex === 0 ? " disabled" : "") + '>Move up</button>' +
                '<button type="button" data-move="down" data-day="' + dayIndex + '" data-index="' + stopIndex + '" aria-label="Move ' + escapeHtml(item.name) + ' later"' + (stopIndex === day.stops.length - 1 ? " disabled" : "") + '>Move down</button>' +
                '<button type="button" data-remove-stop data-day="' + dayIndex + '" data-index="' + stopIndex + '">Remove</button>' +
              '</div>' +
            '</div>' +
          '</li>'
        );
      }).join("");
      return (
        '<section class="itinerary-day" aria-labelledby="day-title-' + dayIndex + '">' +
          '<div class="itinerary-day__heading"><p class="eyebrow">Day ' + (dayIndex + 1) + '</p><h3 id="day-title-' + dayIndex + '">' + escapeHtml(trip.experienceLabel) + '</h3></div>' +
          (day.stops.length
            ? '<ol class="itinerary-stops">' + rows + '</ol>'
            : '<p class="empty-state">No destinations in this day yet. Add one below.</p>') +
          '<div class="local-connect-note"><h3>Local experiences to look for</h3>' +
            '<p>Ask about local food, coffee, and crafts for this area. Current listings do not identify a seller, address, price, or availability.</p>' +
            '<p>Product ideas: ' + escapeHtml(data.localProducts.map(function (item) { return item.name; }).join(" · ")) + '.</p>' +
            '<p>' + escapeHtml(day.stops.map(function (id) { return getDestination(id); }).filter(Boolean).map(function (item) { return item.localSupport || []; }).flat().join(" · ") || "No destination selected yet." ) + '</p>' +
          '</div>' +
          '<label for="day-note-' + dayIndex + '">Notes for day ' + (dayIndex + 1) + '</label>' +
          '<textarea id="day-note-' + dayIndex + '" data-day-note="' + dayIndex + '" rows="2" maxlength="500" placeholder="Add a personal note"></textarea>' +
          '<div class="itinerary-add">' +
            '<label for="add-stop-' + dayIndex + '">Add a destination</label>' +
            '<select id="add-stop-' + dayIndex + '" data-add-select="' + dayIndex + '">' + options + '</select>' +
            '<button type="button" class="button button--small" data-add-stop="' + dayIndex + '">Add stop</button>' +
          '</div>' +
        '</section>'
      );
    }).join("");
    trip.days.forEach(function (day, index) {
      var note = document.querySelector('[data-day-note="' + index + '"]');
      if (note) note.value = day.note || "";
    });
    var summary = document.getElementById("trip-summary");
    if (summary) {
      summary.textContent = trip.duration + (trip.duration === 1 ? " day" : " days") +
        " · " + trip.people + (trip.people === 1 ? " traveller" : " travellers") +
        " · " + trip.transport + (trip.departure ? " · from " + trip.departure : "") +
        (trip.budget ? " · Budget per person: IDR " + new Intl.NumberFormat("id-ID").format(Number(trip.budget)) : "");
    }
    renderTripMap();
  }

  function renderTripMap() {
    var mapList = document.getElementById("trip-map-stops");
    if (!mapList || !trip) return;
    mapList.innerHTML = trip.days.map(function (day, dayIndex) {
      return day.stops.map(function (id, stopIndex) {
        var item = getDestination(id);
        return item
          ? '<li><span>Day ' + (dayIndex + 1) + ', stop ' + (stopIndex + 1) + '</span><a href="https://www.google.com/maps/search/?api=1&query=' +
            encodeURIComponent(item.name + ", Lampung") + '" target="_blank" rel="noopener noreferrer">' +
            escapeHtml(item.name) + '</a></li>'
          : "";
      }).join("");
    }).join("");
    if (!mapList.innerHTML) mapList.innerHTML = '<li class="empty-state">Add a destination to show it here.</li>';
  }

  function initPlan() {
    startTripBuilder();
    var build = document.getElementById("build-trip");
    if (build) build.addEventListener("click", makeTrip);
    var shared = new URLSearchParams(window.location.search).get("trip");
    if (shared) {
      try {
        trip = JSON.parse(shared);
        if (!isValidTrip(trip)) throw new Error("Invalid itinerary");
        renderTrip();
        document.getElementById("itinerary-result").hidden = false;
        setStatus(document.getElementById("trip-status"), "Shared itinerary loaded. It is not saved until you choose Save trip.", false);
      } catch (error) {
        setStatus(document.getElementById("trip-status"), "This shared itinerary could not be opened.", true);
      }
    }
    var saved = safeRead(tripKey, null, document.getElementById("trip-status"));
    if (saved && saved.current && saved.current.days && !trip) {
      document.getElementById("saved-trip-select").value = "";
    }
    var actions = document.getElementById("itinerary-result");
    if (actions) {
      actions.addEventListener("click", function (event) {
        var move = event.target.closest("[data-move]");
        var remove = event.target.closest("[data-remove-stop]");
        var add = event.target.closest("[data-add-stop]");
        if (move) {
          var list = trip.days[Number(move.dataset.day)].stops;
          var from = Number(move.dataset.index);
          var to = move.dataset.move === "up" ? from - 1 : from + 1;
          if (to >= 0 && to < list.length) {
            var value = list[from];
            list[from] = list[to];
            list[to] = value;
            renderTrip();
          }
        }
        if (remove) {
          trip.days[Number(remove.dataset.day)].stops.splice(Number(remove.dataset.index), 1);
          renderTrip();
        }
        if (add) {
          var select = document.querySelector('[data-add-select="' + add.dataset.addStop + '"]');
          var stops = trip.days[Number(add.dataset.addStop)].stops;
          if (select && select.value && stops.indexOf(select.value) === -1) {
            stops.push(select.value);
            renderTrip();
          }
        }
      });
      actions.addEventListener("input", function (event) {
        if (event.target.matches("[data-day-note]")) {
          trip.days[Number(event.target.dataset.dayNote)].note = event.target.value;
        }
      });
    }
    var save = document.getElementById("save-trip");
    if (save) save.addEventListener("click", function () {
      if (!trip) return;
      var stored = safeRead(tripKey, { saved: [], current: null }, document.getElementById("trip-status"));
      if (!stored || !Array.isArray(stored.saved)) stored = { saved: [], current: null };
      stored.current = trip;
      stored.saved = stored.saved.filter(function (item) { return item.id !== trip.id; });
      stored.saved.unshift(trip);
      safeWrite(tripKey, stored, document.getElementById("trip-status"));
      updateSavedTrips(stored.saved);
    });
    var load = document.getElementById("load-trip");
    if (load) load.addEventListener("click", function () {
      var stored = safeRead(tripKey, { saved: [], current: null }, document.getElementById("trip-status"));
      var selected = stored && Array.isArray(stored.saved) && stored.saved.find(function (item) { return item.id === document.getElementById("saved-trip-select").value; });
      if (!selected) {
        setStatus(document.getElementById("trip-status"), "Choose a saved trip first.", true);
        return;
      }
      trip = selected;
      renderTrip();
      document.getElementById("itinerary-result").hidden = false;
      setStatus(document.getElementById("trip-status"), "Saved trip opened.", false);
    });
    var share = document.getElementById("share-trip");
    if (share) share.addEventListener("click", function () { shareTrip(); });
    var print = document.getElementById("print-trip");
    if (print) print.addEventListener("click", function () { window.print(); });
    var reset = document.getElementById("reset-trip");
    if (reset) reset.addEventListener("click", function () {
      trip = null;
      document.getElementById("itinerary-result").hidden = true;
      document.querySelectorAll('input[name="experience"], input[name="duration"], input[name="favorites"]').forEach(function (input) {
        input.checked = false;
      });
      document.getElementById("custom-days").value = "4";
      document.getElementById("custom-days").disabled = true;
      document.getElementById("departure").value = "";
      document.getElementById("people").value = "1";
      document.getElementById("transport").selectedIndex = 0;
      document.getElementById("budget").value = "";
      document.querySelectorAll("[data-wizard-step]").forEach(function (step) {
        var visible = step.dataset.wizardStep === "1";
        step.hidden = !visible;
        step.setAttribute("aria-hidden", visible ? "false" : "true");
      });
      document.getElementById("wizard-progress").textContent = "Step 1 of 4";
      document.getElementById("wizard-progress").setAttribute("aria-valuenow", "1");
      setStatus(document.getElementById("wizard-status"), "Itinerary reset. Saved trips remain on this device.", false);
      root.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    var storedTrips = safeRead(tripKey, { saved: [], current: null }, document.getElementById("trip-status"));
    updateSavedTrips(storedTrips && Array.isArray(storedTrips.saved) ? storedTrips.saved : []);
  }

  function isValidTrip(value) {
    return Boolean(value && typeof value === "object" &&
      Number.isInteger(value.duration) && value.duration >= 1 && value.duration <= 14 &&
      Array.isArray(value.days) && value.days.length === value.duration &&
      value.days.every(function (day) {
        return day && Array.isArray(day.stops) &&
          day.stops.every(function (id) { return Boolean(getDestination(id)); });
      }));
  }

  function updateSavedTrips(saved) {
    var select = document.getElementById("saved-trip-select");
    if (!select) return;
    select.innerHTML = '<option value="">Choose a saved trip</option>' + saved.map(function (item) {
      return '<option value="' + escapeHtml(item.id) + '">' + escapeHtml(item.experienceLabel || "Saved trip") + ' · ' +
        escapeHtml(item.duration) + (item.duration === 1 ? " day" : " days") + '</option>';
    }).join("");
  }

  function shareTrip() {
    var status = document.getElementById("trip-status");
    if (!trip) {
      setStatus(status, "Build an itinerary before sharing it.", true);
      return;
    }
    var url = new URL(window.location.href);
    url.search = "";
    url.searchParams.set("trip", JSON.stringify(trip));
    var text = "My Lampung itinerary: " + trip.experienceLabel + ", " + trip.duration + (trip.duration === 1 ? " day." : " days.");
    if (navigator.share) {
      navigator.share({ title: "Lampung Journey Lab", text: text, url: url.toString() })
        .then(function () { setStatus(status, "Share sheet opened.", false); })
        .catch(function (error) {
          if (error.name !== "AbortError") setStatus(status, "Sharing was not completed. Try copying the itinerary link.", true);
        });
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url.toString())
        .then(function () { setStatus(status, "Itinerary link copied. Anyone opening it needs access to this site.", false); })
        .catch(function () { window.prompt("Copy this itinerary link", url.toString()); });
      return;
    }
    window.prompt("Copy this itinerary link", url.toString());
  }

  function initPassport() {
    var status = document.getElementById("passport-status");
    var saved = safeRead(passportKey, { name: "", visits: [] }, status);
    if (saved && Array.isArray(saved.visits)) passport = saved;
    var nameInput = document.getElementById("passport-name");
    if (nameInput) nameInput.value = passport.name || "";
    var today = new Date();
    var dateInput = document.getElementById("visit-date");
    if (dateInput) dateInput.value = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, "0"), String(today.getDate()).padStart(2, "0")].join("-");

    var form = document.getElementById("visit-form");
    if (form) form.addEventListener("submit", function (event) {
      event.preventDefault();
      var id = document.getElementById("visit-destination").value;
      var item = getDestination(id);
      if (!item) {
        setStatus(status, "Choose a destination to add a stamp.", true);
        return;
      }
      var photo = document.getElementById("visit-photo").files[0];
      if (photo && (!/^image\//.test(photo.type) || photo.size > 1024 * 1024)) {
        setStatus(status, "Choose an image smaller than 1 MB.", true);
        return;
      }
      var record = {
        id: id,
        date: dateInput.value,
        note: document.getElementById("visit-note").value.trim(),
        photo: "",
      };
      function saveRecord() {
        passport.visits = passport.visits.filter(function (visit) { return visit.id !== id; });
        passport.visits.unshift(record);
        if (safeWrite(passportKey, passport, status)) renderPassport();
      }
      if (photo) {
        var reader = new FileReader();
        reader.onload = function () {
          record.photo = String(reader.result);
          saveRecord();
        };
        reader.onerror = function () {
          setStatus(status, "The selected photo could not be read.", true);
        };
        reader.readAsDataURL(photo);
      } else {
        var existing = passport.visits.find(function (visit) { return visit.id === id; });
        if (existing) record.photo = existing.photo || "";
        saveRecord();
      }
    });
    var profile = document.getElementById("profile-form");
    if (profile) profile.addEventListener("submit", function (event) {
      event.preventDefault();
      passport.name = nameInput.value.trim();
      if (safeWrite(passportKey, passport, status)) renderPassport();
    });
    var list = document.getElementById("passport-stamps");
    if (list) list.addEventListener("click", function (event) {
      var remove = event.target.closest("[data-remove-visit]");
      var edit = event.target.closest("[data-edit-visit]");
      if (remove) {
        passport.visits = passport.visits.filter(function (visit) { return visit.id !== remove.dataset.removeVisit; });
        if (safeWrite(passportKey, passport, status)) renderPassport();
      }
      if (edit) {
        var visit = passport.visits.find(function (item) { return item.id === edit.dataset.editVisit; });
        if (visit) {
          document.getElementById("visit-destination").value = visit.id;
          document.getElementById("visit-date").value = visit.date || "";
          document.getElementById("visit-note").value = visit.note || "";
          document.getElementById("visit-form").scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
    var share = document.getElementById("share-recap");
    if (share) share.addEventListener("click", sharePassport);
    renderPassport();
  }

  function achievement(id, title, earned) {
    return '<li class="achievement' + (earned ? " is-earned" : "") + '" aria-label="' +
      escapeHtml(title + (earned ? ", earned" : ", not yet earned")) + '">' +
      '<span class="achievement__stamp" aria-hidden="true">' + (earned ? "✓" : "·") + '</span>' +
      '<span>' + escapeHtml(title) + '</span></li>';
  }

  function renderPassport() {
    var list = document.getElementById("passport-stamps");
    var total = document.getElementById("stamp-total");
    var categories = document.getElementById("passport-categories");
    var name = document.getElementById("passport-display-name");
    var recap = document.getElementById("passport-recap");
    if (!list) return;
    var visited = passport.visits || [];
    if (total) total.textContent = String(visited.length);
    if (name) name.textContent = passport.name || "Your travel passport";
    var uniqueCategories = Array.from(new Set(visited.map(function (visit) {
      var item = getDestination(visit.id);
      return item && item.category;
    }).filter(Boolean)));
    if (categories) categories.textContent = uniqueCategories.length ? uniqueCategories.join(" · ") : "No categories collected yet";
    list.innerHTML = visited.length ? visited.map(function (visit) {
      var item = getDestination(visit.id);
      if (!item) return "";
      return '<article class="stamp-card">' +
        '<div class="stamp-card__art"><img src="../' + escapeHtml(item.image) + '" alt="" aria-hidden="true" width="92" height="92" loading="lazy" decoding="async"><span>' + escapeHtml(item.name.split(" ").map(function (word) { return word[0]; }).join("").slice(0, 3)) + '</span></div>' +
        '<div class="stamp-card__body"><p class="eyebrow">Personal, unverified record</p><h3>' + escapeHtml(item.name) + '</h3>' +
        '<p>' + escapeHtml(visit.date || "Date not recorded") + '</p>' +
        (visit.note ? '<p class="stamp-card__note">' + escapeHtml(visit.note) + '</p>' : "") +
        (visit.photo ? '<img class="stamp-card__photo" src="' + escapeHtml(visit.photo) + '" alt="Personal travel memory for ' + escapeHtml(item.name) + '" width="500" height="320">' : "") +
        '<div class="stamp-card__actions"><button type="button" data-edit-visit="' + escapeHtml(visit.id) + '">Edit record</button>' +
        '<button type="button" data-remove-visit="' + escapeHtml(visit.id) + '">Remove stamp</button></div></div></article>';
    }).join("") : '<p class="empty-state">No stamps yet. Add a destination you have visited to start your personal record.</p>';
    var ids = visited.map(function (visit) { return visit.id; });
    var earned = {
      first: visited.length > 0,
      ocean: ids.some(function (id) { return ["pahawang", "kiluan", "mutun"].indexOf(id) !== -1; }),
      culture: ids.indexOf("siger") !== -1,
      nature: ids.some(function (id) { return ["way-kambas", "gigi-hiu", "ranau"].indexOf(id) !== -1; }),
      local: visited.length >= 3,
    };
    var achievements = document.getElementById("passport-achievements");
    if (achievements) achievements.innerHTML = [
      achievement("first", "First Journey", earned.first),
      achievement("ocean", "Ocean Explorer", earned.ocean),
      achievement("culture", "Culture Seeker", earned.culture),
      achievement("nature", "Nature Wanderer", earned.nature),
      achievement("local", "Lampung Collector", earned.local),
    ].join("");
    if (recap) recap.textContent = visited.length
      ? visited.map(function (visit) { var item = getDestination(visit.id); return item && item.name; }).filter(Boolean).join(" · ")
      : "Your recorded destinations will appear here.";
  }

  function sharePassport() {
    var status = document.getElementById("passport-status");
    var visits = passport.visits || [];
    var names = visits.map(function (visit) { var item = getDestination(visit.id); return item && item.name; }).filter(Boolean);
    if (!names.length) {
      setStatus(status, "Add a destination stamp before sharing your recap.", true);
      return;
    }
    var text = (passport.name ? passport.name + "'s" : "My") + " Lampung travel recap: " + names.join(", ") + ".";
    if (navigator.share) {
      navigator.share({ title: "Lampung Travel Passport", text: text })
        .then(function () { setStatus(status, "Share sheet opened.", false); })
        .catch(function (error) {
          if (error.name !== "AbortError") setStatus(status, "Sharing was not completed.", true);
        });
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        setStatus(status, "Travel recap copied.", false);
      }).catch(function () {
        window.prompt("Copy your travel recap", text);
      });
    } else {
      window.prompt("Copy your travel recap", text);
    }
  }

  function initLocal() {
    var filter = document.getElementById("local-filter");
    var search = document.getElementById("local-search");
    var list = document.getElementById("local-results");
    var status = document.getElementById("local-result-count");
    function render() {
      var query = search ? search.value.trim().toLocaleLowerCase() : "";
      var visible = data.localProducts.filter(function (item) {
        return (activeCategory === "All" || item.category === activeCategory) &&
          (item.name + " " + item.category + " " + item.description).toLocaleLowerCase().indexOf(query) !== -1;
      });
      if (list) {
        list.innerHTML = visible.length ? visible.map(function (item) {
          return '<article class="local-card"><img src="../' + escapeHtml(item.image.replace(/^assets\//, "assets/")) +
            '" width="720" height="500" loading="lazy" decoding="async" alt="' + escapeHtml(item.alt) + '">' +
            '<div><p class="eyebrow">' + escapeHtml(item.category) + '</p><h3>' + escapeHtml(item.name) + '</h3>' +
            '<p>' + escapeHtml(item.description) + '</p><p class="local-card__notice">Seller details not yet verified</p></div></article>';
        }).join("") : '<p class="empty-state">No product examples match that search. Verified seller profiles are not available yet.</p>';
      }
      if (status) status.textContent = visible.length
        ? visible.length + " product categories shown. These are not verified seller listings."
        : "No product categories match.";
    }
    if (filter) {
      filter.addEventListener("click", function (event) {
        var button = event.target.closest("[data-local-category]");
        if (!button) return;
        activeCategory = button.dataset.localCategory;
        Array.prototype.forEach.call(filter.querySelectorAll("[data-local-category]"), function (item) {
          item.setAttribute("aria-pressed", item === button ? "true" : "false");
        });
        render();
      });
    }
    if (search) search.addEventListener("input", render);
    render();
  }

  initHeader();
  if (page === "home") initHome();
  if (page === "explore") initExplore();
  if (page === "plan") initPlan();
  if (page === "passport") initPassport();
  if (page === "local") initLocal();
})();
