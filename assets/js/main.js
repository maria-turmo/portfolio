(function () {
  window.revealReady = true;

  // Año actual en el pie de página.
  var year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Si la foto ya había fallado antes de que cargara este script, la retiramos
  // para que se vean las iniciales (el atributo onerror cubre el resto de casos).
  var photo = document.querySelector(".portrait img");
  if (photo && photo.complete && photo.naturalWidth === 0) {
    photo.remove();
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canObserve = "IntersectionObserver" in window;

  // Retardo escalonado para los elementos de una misma rejilla.
  document.querySelectorAll("[data-stagger]").forEach(function (group) {
    Array.prototype.forEach.call(group.children, function (item, index) {
      item.style.setProperty("--i", index % 4);
    });
  });

  // Aparición suave al entrar en pantalla.
  var revealables = document.querySelectorAll(".reveal, .draw");
  if (reduceMotion || !canObserve) {
    revealables.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -5% 0px", threshold: 0.12 });

    revealables.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  // Enlace activo en la navegación según la sección visible.
  var navLinks = document.querySelectorAll(".site-nav-list a");
  if (canObserve && navLinks.length) {
    var linkFor = {};
    navLinks.forEach(function (link) {
      linkFor[link.getAttribute("href").slice(1)] = link;
    });

    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.remove("is-active");
        });
        var active = linkFor[entry.target.id];
        if (active) {
          active.classList.add("is-active");
          // En móvil, desplaza solo la fila del menú (no la página) para que se vea el enlace activo.
          var list = active.closest(".site-nav-list");
          if (list && list.scrollWidth > list.clientWidth) {
            list.scrollTo({ left: active.offsetLeft - list.clientWidth / 2 + active.offsetWidth / 2, behavior: "smooth" });
          }
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    // La cabecera también se observa: al volver arriba no queda ningún enlace marcado.
    document.querySelectorAll("#inicio, main section[id]").forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  // Cambio de tema claro / oscuro, con transición circular desde el botón si el navegador la admite.
  var root = document.documentElement;
  var toggle = document.querySelector(".theme-toggle");
  if (toggle) {
    var syncLabel = function () {
      var dark = root.getAttribute("data-theme") === "dark";
      toggle.setAttribute("aria-label", dark ? "Cambiar a tema claro" : "Cambiar a tema oscuro");
    };
    syncLabel();
    toggle.hidden = false;

    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      var apply = function () {
        root.setAttribute("data-theme", next);
        syncLabel();
      };
      try { localStorage.setItem("theme", next); } catch (e) {}

      if (!document.startViewTransition || reduceMotion) {
        apply();
        return;
      }
      var box = toggle.getBoundingClientRect();
      var x = box.left + box.width / 2;
      var y = box.top + box.height / 2;
      var radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      document.startViewTransition(apply).ready.then(function () {
        root.animate(
          { clipPath: ["circle(0 at " + x + "px " + y + "px)", "circle(" + radius + "px at " + x + "px " + y + "px)"] },
          { duration: 700, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)", pseudoElement: "::view-transition-new(root)" }
        );
      });
    });
  }

  // Menú móvil a pantalla completa: se abre con el botón y se cierra al elegir
  // una sección, con Escape o al pasar a escritorio.
  var menuToggle = document.querySelector(".menu-toggle");
  var siteNav = document.querySelector(".site-nav");
  if (menuToggle && siteNav) {
    var desktop = window.matchMedia("(min-width: 48em)");
    var setMenu = function (open) {
      siteNav.classList.toggle("is-open", open);
      root.classList.toggle("menu-open", open);
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    };
    menuToggle.hidden = false;
    navLinks.forEach(function (link, index) {
      link.parentNode.style.setProperty("--i", index);
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });
    menuToggle.addEventListener("click", function () {
      setMenu(!siteNav.classList.contains("is-open"));
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
        setMenu(false);
        menuToggle.focus();
      }
    });
    desktop.addEventListener("change", function (event) {
      if (event.matches) setMenu(false);
    });
  }

  // Botones del CV: si el PDF aún no se ha subido, se ocultan (solo en la web publicada).
  var cvLinks = document.querySelectorAll("[data-cv]");
  if (cvLinks.length && location.protocol.indexOf("http") === 0 && window.fetch) {
    fetch(cvLinks[0].getAttribute("href"), { method: "HEAD" }).then(function (res) {
      if (!res.ok) throw new Error("CV no encontrado");
    }).catch(function () {
      cvLinks.forEach(function (link) {
        (link.closest("[data-cv-item]") || link).hidden = true;
      });
    });
  }

  // Barra fina de progreso de lectura bajo la navegación.
  var nav = document.querySelector(".site-nav");
  var ticking = false;
  function updateProgress() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    nav.style.setProperty("--progress", max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    ticking = false;
  }
  if (nav) {
    window.addEventListener("scroll", function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateProgress);
      }
    }, { passive: true });
    updateProgress();
  }
})();
