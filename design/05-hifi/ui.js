(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var params = new URLSearchParams(location.search);

  var waIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.5 3.5A11 11 0 0 0 2.1 17.2L1 23l5.9-1.1A11 11 0 0 0 20.5 3.5zM12 20.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3.5.6.6-3.4-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.6-6.1c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-2-1.2 7.4 7.4 0 0 1-1.4-1.7c-.1-.3 0-.4.1-.5l.4-.4.2-.3a.5.5 0 0 0 0-.5c-.1-.1-.5-1.3-.7-1.7s-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.8 11.8 0 0 0 4.4 3.8c.6.2 1.1.2 1.5.1a2.5 2.5 0 0 0 1.6-1.1 2 2 0 0 0 .1-1.2c-.1-.1-.2-.2-.4-.2z"/></svg>';

  document.querySelectorAll("[data-wa]").forEach(function (link) {
    var page = document.body.dataset.page || "the site";
    var pkg = document.body.dataset.package || params.get("package") || "";
    var text = "Hello HorseBees. I was on " + page;
    if (pkg) text += ", looking at " + pkg;
    text += ". I would like to plan a trip.";
    link.href = "https://wa.me/919810026400?text=" + encodeURIComponent(text);
    link.innerHTML = waIcon;
  });

  var nav = document.querySelector("[data-nav]");
  var sentinel = document.querySelector("[data-nav-sentinel]");
  if (nav && sentinel && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      nav.classList.toggle("nav--solid", !entries[0].isIntersecting);
    }).observe(sentinel);
  }

  var dots = Array.prototype.slice.call(document.querySelectorAll(".journey__dot"));
  function setActive(id) {
    dots.forEach(function (dot) {
      var on = dot.getAttribute("href") === "#" + id;
      dot.classList.toggle("is-active", on);
      if (on) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
  }
  if (dots.length && "IntersectionObserver" in window) {
    document.querySelectorAll("[data-scene]").forEach(function (section) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      }, { rootMargin: "-40% 0px -45% 0px", threshold: 0.01 }).observe(section);
    });
  }

  var legButtons = Array.prototype.slice.call(document.querySelectorAll("[data-leg]"));
  var legStatus = document.getElementById("leg-status");
  function applyLeg(leg) {
    legButtons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.dataset.leg === leg));
    });
    document.querySelectorAll("[data-filter]").forEach(function (el) {
      var region = el.dataset.region;
      el.hidden = leg !== "all" && region !== "both" && region !== leg;
    });
    dots.forEach(function (dot) {
      var region = dot.dataset.region;
      dot.classList.toggle("is-dim", leg !== "all" && region !== "both" && region !== leg);
    });
    if (legStatus) {
      legStatus.textContent = leg === "india"
        ? "India only. Himalayas, Rajasthan, Kerala and Goa."
        : leg === "world"
          ? "International only. Bali, the Maldives, Dubai and Europe."
          : "Full journey, from the Himalayas out to the world.";
    }
  }
  var currentLeg = "all";
  legButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var leg = btn.dataset.leg;
      var turningOff = btn.getAttribute("aria-pressed") === "true";
      currentLeg = turningOff ? "all" : leg;
      applyLeg(currentLeg);
      var list = document.getElementById("all-journeys");
      var listSeen = false;
      if (list) {
        var rect = list.getBoundingClientRect();
        listSeen = rect.top < window.innerHeight * 0.7 && rect.bottom > 80;
      }
      if (!turningOff && !listSeen) {
        var target = leg === "world" ? "takeoff" : "arrival";
        var node = document.getElementById(target);
        if (node) node.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      }
    });
  });
  applyLeg("all");

  if (fine && !reduce) {
    var cursor = document.querySelector(".cursor");
    if (cursor) {
      document.body.classList.add("cursor-on");
      var dot = cursor.querySelector(".cursor__dot");
      var ring = cursor.querySelector(".cursor__ring");
      var x = -100, y = -100, rx = -100, ry = -100;
      window.addEventListener("pointermove", function (e) {
        x = e.clientX;
        y = e.clientY;
        dot.style.transform = "translate(" + x + "px," + y + "px)";
        var hot = e.target.closest("a, button, .chip, .choice");
        var field = e.target.closest("input, textarea, select");
        cursor.classList.toggle("is-hot", !!hot && !field);
        cursor.classList.toggle("is-hide", !!field);
      });
      var spin = function () {
        rx += (x - rx) * 0.18;
        ry += (y - ry) * 0.18;
        ring.style.transform = "translate(" + rx + "px," + ry + "px)";
        requestAnimationFrame(spin);
      };
      spin();
    }
    document.querySelectorAll(".btn--magnetic").forEach(function (btn) {
      var label = btn.querySelector(".btn__label");
      if (!label) return;
      btn.addEventListener("mousemove", function (e) {
        var r = btn.getBoundingClientRect();
        var dx = Math.max(-8, Math.min(8, (e.clientX - (r.left + r.width / 2)) * 0.25));
        var dy = Math.max(-6, Math.min(6, (e.clientY - (r.top + r.height / 2)) * 0.35));
        label.style.transform = "translate(" + dx + "px," + dy + "px)";
      });
      btn.addEventListener("mouseleave", function () { label.style.transform = ""; });
    });
  }

  function fieldOf(input) { return input.closest(".field"); }
  function messageFor(input) {
    if (input.type === "email") return "Add an email we can actually write to.";
    if (input.name === "phone") return "Add a WhatsApp number, with the country code if it is not India.";
    if (input.name === "name") return "Add a name so we know who to answer.";
    if (input.name === "month") return "Tell us a month, or choose Not sure.";
    return "This one is still open.";
  }
  function validInput(input) {
    var value = (input.value || "").trim();
    if (input.required && !value) return false;
    if (!value) return true;
    if (input.type === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    if (input.name === "phone") return (value.match(/\d/g) || []).length >= 10;
    if (input.name === "name") return value.length >= 2;
    return true;
  }
  function paint(input) {
    var field = fieldOf(input);
    if (!field) return;
    var msg = field.querySelector(".field__msg");
    field.classList.remove("field--error", "field--success");
    if (!validInput(input)) {
      field.classList.add("field--error");
      input.setAttribute("aria-invalid", "true");
      if (msg) msg.textContent = messageFor(input);
      return false;
    }
    input.removeAttribute("aria-invalid");
    if ((input.value || "").trim()) {
      field.classList.add("field--success");
      if (msg) msg.textContent = "We can reply to this.";
    } else if (msg) msg.textContent = "";
    return true;
  }
  function bindFields(form) {
    form.querySelectorAll("input, select, textarea").forEach(function (input) {
      input.addEventListener("blur", function () {
        if (input.required || (input.value || "").trim()) paint(input);
      });
      input.addEventListener("input", function () {
        var field = fieldOf(input);
        if (field && field.classList.contains("field--error") && validInput(input)) {
          paint(input);
        }
      });
    });
  }
  function groupChecked(form, name) {
    return !!form.querySelector('[name="' + name + '"]:checked');
  }
  function showAlert(form, items) {
    var box = form.querySelector(".form-alert");
    if (!box) return;
    if (!items.length) { box.hidden = true; return; }
    box.hidden = false;
    box.innerHTML = "<p>A few things are missing.</p><ul>" + items.map(function (item) {
      return '<li><a href="#' + item.id + '">' + item.text + "</a></li>";
    }).join("") + "</ul>";
  }

  var sample = {
    who: "Two of us",
    adults: "2",
    children: "None",
    places: ["Himalayas"],
    month: "September",
    nights: "8–10 nights",
    pace: "Slow. One thing a day.",
    stay: "A house with a name",
    budget: "₹1,00,000–₹2,00,000 for two",
    note: "We like early starts and empty monasteries. No shopping stops.",
    name: "Meera Iyer",
    phone: "9845011220",
    email: "meera@example.com",
    reply: "WhatsApp",
    city: "Bengaluru",
    feel: "Quiet mornings, a good bed, one long walk."
  };

  function fillSample(form) {
    if (!form) return;
    form.querySelectorAll("input, select, textarea").forEach(function (input) {
      var key = input.name;
      if (input.type === "radio" && sample[key] && input.value === sample[key]) input.checked = true;
      if (input.type === "checkbox" && sample.places && sample.places.indexOf(input.value) >= 0) input.checked = true;
      if (input.type !== "radio" && input.type !== "checkbox" && sample[key]) input.value = sample[key];
    });
  }

  function readForm(form) {
    var data = {};
    new FormData(form).forEach(function (value, key) {
      if (data[key]) {
        data[key] = [].concat(data[key], value);
      } else data[key] = value;
    });
    return data;
  }

  var packageForm = document.getElementById("package-form");
  if (packageForm) {
    bindFields(packageForm);
    packageForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      var items = [];
      packageForm.querySelectorAll("input, select, textarea").forEach(function (input) {
        if (input.required && !paint(input)) {
          ok = false;
          items.push({ id: input.id, text: messageFor(input) });
        }
      });
      showAlert(packageForm, items);
      if (!ok) return;
      var data = readForm(packageForm);
      try { sessionStorage.setItem("hb-enquiry", JSON.stringify(data)); } catch (err) {}
      packageForm.hidden = true;
      var thanks = document.getElementById("package-thanks");
      if (thanks) thanks.hidden = false;
    });
  }

  // Native <dialog> fallback for light dismiss where closedBy isn't supported
  if (typeof HTMLDialogElement !== "undefined" && !("closedBy" in HTMLDialogElement.prototype)) {
    var isOutside = function (e, dlg) {
      var r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    document.querySelectorAll('dialog[closedby="any"]').forEach(function (dlg) {
      var pressedOut = false;
      dlg.addEventListener("pointerdown", function (e) { pressedOut = isOutside(e, dlg); });
      dlg.addEventListener("pointerup", function (e) { if (pressedOut && isOutside(e, dlg)) dlg.close(); });
    });
  }

  // Inline quick-enquiry <dialog> used on home.html & packages.html
  var quickDlg = document.getElementById("quick-enquire-dialog");
  if (quickDlg && typeof quickDlg.showModal === "function") {
    var qForm = document.getElementById("quick-enquire-form");
    var qCtx = document.getElementById("quick-enquire-context");
    var qPkg = qForm && qForm.querySelector('[name="package"]');
    var qDest = qForm && qForm.querySelector('[name="destination"]');
    var qSrc = qForm && qForm.querySelector('[name="source"]');
    var qMore = document.getElementById("quick-enquire-more");
    var qClose = quickDlg.querySelector("[data-close-dialog]");
    if (qClose) qClose.addEventListener("click", function () { quickDlg.close(); });
    if (qForm) {
      bindFields(qForm);
      qForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var items = [];
        qForm.querySelectorAll("input, select, textarea").forEach(function (input) {
          if (input.required && !paint(input)) items.push({ id: input.id, text: messageFor(input) });
        });
        showAlert(qForm, items);
        if (items.length) {
          var first = document.getElementById(items[0].id);
          if (first) first.focus();
          return;
        }
        try { sessionStorage.setItem("hb-enquiry", JSON.stringify(readForm(qForm))); } catch (err) {}
        quickDlg.close();
        location.href = "enquire.html?view=thanks";
      });
    }
    document.querySelectorAll("[data-open-enquire]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        var pkgName = btn.dataset.package || "";
        var destName = btn.dataset.destination || "";
        var srcName = btn.dataset.source || "quick-modal";
        if (qPkg) qPkg.value = pkgName;
        if (qDest) qDest.value = destName;
        if (qSrc) qSrc.value = srcName;
        if (qCtx) qCtx.textContent = pkgName ? "About " + pkgName + " (" + destName + "). Change anything below." : "No journey chosen yet. That is fine.";
        if (qMore) {
          var qs = new URLSearchParams({ view: "planner", package: pkgName, destination: destName, source: srcName });
          qMore.href = "enquire.html?" + qs.toString();
        }
        document.body.classList.add("modal-open");
        quickDlg.showModal();
      });
    });
    quickDlg.addEventListener("close", function () {
      document.body.classList.remove("modal-open");
      quickDlg.returnValue = "";
    });
  }

  // Packages catalog filtering (packages.html)
  var catalogGrid = document.getElementById("catalog-grid");
  if (catalogGrid) {
    var regionBtns = Array.prototype.slice.call(document.querySelectorAll("[data-catalog-region]"));
    var destBtns = Array.prototype.slice.call(document.querySelectorAll("[data-catalog-dest]"));
    var countEl = document.getElementById("catalog-count");
    var cards = Array.prototype.slice.call(catalogGrid.querySelectorAll("[data-region]"));
    var selRegion = "all";
    var selDest = "all";
    var updateCatalog = function () {
      var shown = 0;
      cards.forEach(function (card) {
        var rOk = selRegion === "all" || card.dataset.region === selRegion;
        var dOk = selDest === "all" || card.dataset.dest === selDest;
        card.hidden = !(rOk && dOk);
        if (!card.hidden) shown++;
      });
      if (countEl) countEl.textContent = shown + (shown === 1 ? " journey" : " journeys");
    };
    regionBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        selRegion = btn.dataset.catalogRegion;
        regionBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
        if (selRegion !== "all") {
          selDest = "all";
          destBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.catalogDest === "all")); });
        }
        updateCatalog();
      });
    });
    destBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        selDest = btn.dataset.catalogDest;
        destBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
        updateCatalog();
      });
    });
    updateCatalog();
  }

  var stage = document.querySelector("[data-stage]");
  if (!stage) return;

  var view = params.get("view") || "planner";
  if (["modal", "planner", "thanks", "fields"].indexOf(view) < 0) view = "planner";
  stage.dataset.view = view;
  stage.dataset.stage = view;
  document.body.classList.toggle("modal-open", view === "modal");

  var modalForm = document.getElementById("modal-form");
  var planner = document.getElementById("planner");
  if (params.get("sample") === "1") {
    fillSample(modalForm);
    fillSample(planner);
  }
  var pkg = params.get("package") || "";
  var destination = params.get("destination") || "";
  var source = params.get("source") || "enquire";
  function prefill(form) {
    if (!form) return;
    var p = form.querySelector('[name="package"]');
    var d = form.querySelector('[name="destination"]');
    var s = form.querySelector('[name="source"]');
    if (p && pkg) p.value = pkg;
    if (d && destination) d.value = destination;
    if (s) s.value = source;
    var line = form.querySelector("[data-about]");
    if (line) line.textContent = pkg ? "About " + pkg + ". Change anything that is wrong." : "No journey chosen yet. That is fine.";
    var destSelect = form.querySelector('select[name="destination"]');
    if (destSelect && destination) destSelect.value = destination;
    if (destination) {
      form.querySelectorAll('[name="place"]').forEach(function (box) {
        if (box.value === destination) box.checked = true;
      });
    }
    var day = params.get("day");
    if (day) {
      var feel = form.querySelector('[name="feel"], [name="note"]');
      if (feel && !feel.value) feel.value = "Asking about day " + day + " of " + (pkg || "the journey") + ".";
    }
  }
  prefill(modalForm);
  prefill(planner);
  var contextTitle = document.getElementById("modal-context-title");
  if (contextTitle) contextTitle.textContent = pkg || "A journey not named yet";
  var contextKicker = document.getElementById("modal-context-kicker");
  if (contextKicker) contextKicker.textContent = destination || "HorseBees";

  function closeModal() {
    if (history.length > 1) history.back();
    else location.href = "home.html";
  }
  document.querySelectorAll("[data-close-modal]").forEach(function (el) {
    el.addEventListener("click", closeModal);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && stage.dataset.view === "modal") closeModal();
  });
  if (view === "modal") {
    var heading = document.getElementById("modal-title");
    if (heading) { heading.tabIndex = -1; heading.focus(); }
  }

  if (modalForm) {
    bindFields(modalForm);
    modalForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var items = [];
      modalForm.querySelectorAll("input, select, textarea").forEach(function (input) {
        if (input.required && !paint(input)) items.push({ id: input.id, text: messageFor(input) });
      });
      showAlert(modalForm, items);
      if (items.length) return;
      try { sessionStorage.setItem("hb-enquiry", JSON.stringify(readForm(modalForm))); } catch (err) {}
      location.href = "enquire.html?view=thanks";
    });
  }

  if (!planner) {
    renderThanks();
    return;
  }
  bindFields(planner);
  var steps = Array.prototype.slice.call(planner.querySelectorAll("[data-step]"));
  var stepButtons = Array.prototype.slice.call(document.querySelectorAll("[data-goto]"));
  var intros = Array.prototype.slice.call(document.querySelectorAll("[data-intro]"));
  var index = Math.max(1, Math.min(4, parseInt(params.get("step") || "1", 10)));

  function showStep(n) {
    index = n;
    steps.forEach(function (step) { step.hidden = Number(step.dataset.step) !== n; });
    stepButtons.forEach(function (btn) {
      var on = Number(btn.dataset.goto) === n;
      if (on) btn.setAttribute("aria-current", "step");
      else btn.removeAttribute("aria-current");
    });
    intros.forEach(function (block) { block.hidden = Number(block.dataset.intro) !== n; });
    var activeIntro = document.querySelector('[data-intro="' + n + '"] h1');
    if (activeIntro) {
      activeIntro.tabIndex = -1;
      activeIntro.focus({ preventScroll: false });
    }
  }
  function validateStep(n) {
    var step = planner.querySelector('[data-step="' + n + '"]');
    var items = [];
    if (n === 1 && !groupChecked(planner, "who")) items.push({ id: "who-two", text: "Tell us who is coming." });
    step.querySelectorAll("input, select, textarea").forEach(function (input) {
      if (input.required && !paint(input)) items.push({ id: input.id, text: messageFor(input) });
    });
    if (n === 2 && !groupChecked(planner, "place") && !(planner.querySelector('[name="unsure"]') || {}).checked) {
      items.push({ id: "place-himalayas", text: "Choose a place, or say you are not sure." });
    }
    if (n === 3 && !groupChecked(planner, "pace")) items.push({ id: "pace-slow", text: "Tell us the pace." });
    if (n === 3 && !groupChecked(planner, "stay")) items.push({ id: "stay-house", text: "Tell us the kind of bed you want." });
    if (n === 3 && !groupChecked(planner, "budget")) items.push({ id: "budget-mid", text: "Give us a budget band. A range is enough." });
    if (n === 4 && !groupChecked(planner, "reply")) items.push({ id: "reply-wa", text: "Tell us how to reply." });
    showAlert(planner, items);
    return !items.length;
  }
  stepButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = Number(btn.dataset.goto);
      if (target > index && !validateStep(index)) return;
      showStep(target);
    });
  });
  planner.addEventListener("click", function (e) {
    var next = e.target.closest("[data-next]");
    var prev = e.target.closest("[data-prev]");
    if (next) {
      if (validateStep(index)) showStep(index + 1);
    }
    if (prev) showStep(index - 1);
  });
  planner.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!validateStep(4)) return;
    try { sessionStorage.setItem("hb-enquiry", JSON.stringify(readForm(planner))); } catch (err) {}
    location.href = "enquire.html?view=thanks";
  });
  showStep(index);
  renderThanks();

  function renderThanks() {
    var root = document.getElementById("thanks-summary");
    if (!root) return;
    var data = null;
    try { data = JSON.parse(sessionStorage.getItem("hb-enquiry") || "null"); } catch (err) {}
    if (!data && params.get("sample") === "1") {
      data = {
        package: "Spiti in Late Light",
        destination: "Himalayas",
        who: sample.who,
        month: sample.month,
        name: sample.name,
        phone: sample.phone,
        email: sample.email,
        reply: sample.reply,
        feel: sample.feel,
        source: "design-preview"
      };
    }
    if (!data) {
      root.innerHTML = "<p>There is no note in this tab yet. The planner will leave one here after you send it.</p>";
      return;
    }
    var rows = [
      ["Journey", data.package || "Not chosen"],
      ["Place", [].concat(data.destination || data.place || "Not chosen").join(", ")],
      ["Who", data.who || "—"],
      ["When", data.month || "—"],
      ["Name", data.name || "—"],
      ["WhatsApp", data.phone || "—"],
      ["Email", data.email || "—"],
      ["Reply by", data.reply || "—"]
    ];
    root.innerHTML = rows.map(function (row) {
      return "<div><dt>" + row[0] + "</dt><dd>" + row[1] + "</dd></div>";
    }).join("");
  }
})();
