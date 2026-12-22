/* 영종도하늘정형외과 · 질환정보센터 — 공통 스크립트 */
(function () {
  "use strict";

  // 모바일 내비게이션 토글
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    });

    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "메뉴 열기");
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "메뉴 열기");
        toggle.focus();
      }
    });
  }

  // 스크롤 시 헤더 그림자
  var header = document.querySelector(".site-header");
  if (header) {
    var onScrollHeader = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScrollHeader();
    window.addEventListener("scroll", onScrollHeader, { passive: true });
  }

  // 연도 표시
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  // 부드러운 등장 효과
  var revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length && "IntersectionObserver" in window) {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      revealEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
    } else {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );
      revealEls.forEach(function (el) {
        io.observe(el);
      });
    }
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  // 읽기 진행률 바 (칼럼 페이지)
  var progress = document.querySelector(".progress-bar");
  var article = document.querySelector(".article-body");
  if (progress && article) {
    var onScrollProgress = function () {
      var rect = article.getBoundingClientRect();
      var top = window.scrollY + rect.top;
      var total = article.offsetHeight - window.innerHeight * 0.6;
      var current = window.scrollY - top + window.innerHeight * 0.3;
      var pct = total > 0 ? (current / total) * 100 : 0;
      progress.style.width = Math.min(100, Math.max(0, pct)) + "%";
    };
    onScrollProgress();
    window.addEventListener("scroll", onScrollProgress, { passive: true });
    window.addEventListener("resize", onScrollProgress);
  }

  // 질환정보 사이드바 / 모바일 목록 아코디언
  document.querySelectorAll(".dic-group-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var group = btn.closest(".dic-group");
      if (!group) return;
      var open = group.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  // 모바일 질환 목록 접이식 토글
  var mobileNavToggle = document.querySelector(".dic-mobile-toggle");
  var mobileNavPanel = document.querySelector(".dic-mobile-panel");
  if (mobileNavToggle && mobileNavPanel) {
    mobileNavToggle.addEventListener("click", function () {
      var open = mobileNavPanel.classList.toggle("is-open");
      mobileNavToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // 본문 섹션 이동 Pill 탭 — 스크롤 위치에 따른 active 표시
  var tabLinks = Array.prototype.slice.call(
    document.querySelectorAll(".dic-tabs a[href^='#']")
  );
  if (tabLinks.length) {
    var tabsBar = document.querySelector(".dic-tabs");
    var tabTargets = tabLinks
      .map(function (link) {
        var el = document.getElementById(link.getAttribute("href").slice(1));
        return el ? { link: link, el: el } : null;
      })
      .filter(Boolean);

    var setActiveTab = function (id) {
      tabLinks.forEach(function (l) {
        var on = l.getAttribute("href") === "#" + id;
        l.classList.toggle("is-active", on);
        if (on) {
          l.setAttribute("aria-current", "true");
        } else {
          l.removeAttribute("aria-current");
        }
      });
    };

    var onScrollTabs = function () {
      if (!tabTargets.length) return;
      var headerH = header ? header.offsetHeight : 0;
      var tabsH = tabsBar ? tabsBar.offsetHeight : 0;
      var line = window.scrollY + headerH + tabsH + 48;
      var current = tabTargets[0];
      tabTargets.forEach(function (t) {
        var top = t.el.getBoundingClientRect().top + window.scrollY;
        if (top <= line) current = t;
      });
      var doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) {
        current = tabTargets[tabTargets.length - 1];
      }
      setActiveTab(current.el.id);
    };

    tabLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setActiveTab(link.getAttribute("href").slice(1));
      });
    });

    onScrollTabs();
    window.addEventListener("scroll", onScrollTabs, { passive: true });
    window.addEventListener("resize", onScrollTabs);
  }

  // 메인 질환정보 부위별 필터
  var filterBtns = Array.prototype.slice.call(
    document.querySelectorAll(".filter-btn[data-filter]")
  );
  var diseaseCards = Array.prototype.slice.call(
    document.querySelectorAll(".disease-card[data-category]")
  );
  if (filterBtns.length && diseaseCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var filter = btn.getAttribute("data-filter");
        filterBtns.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", on ? "true" : "false");
        });
        diseaseCards.forEach(function (card) {
          var show =
            filter === "all" || card.getAttribute("data-category") === filter;
          if (show) {
            card.removeAttribute("hidden");
          } else {
            card.setAttribute("hidden", "");
          }
        });
      });
    });
  }
})();
