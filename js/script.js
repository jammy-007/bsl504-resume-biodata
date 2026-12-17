/* =========================================================
   VTU Web Technology Lab (BSL504) - Program 1 Script
   Uses jQuery 3.7+ and Vanilla JavaScript
   Author: Aaron D (1BO24CS001)
   ========================================================= */

$(document).ready(function () {
  /* 1. Dark / Light Theme Toggle (Persisted in localStorage) */
  function applyTheme(theme) {
    if (theme === "dark") {
      $("html").attr("data-theme", "dark");
      $(".theme-icon").html("&#9728;");
      $(".theme-label").text("Light");
    } else {
      $("html").removeAttr("data-theme");
      $(".theme-icon").html("&#9790;");
      $(".theme-label").text("Dark");
    }
  }

  const savedTheme = localStorage.getItem("site-theme") || "light";
  applyTheme(savedTheme);

  $("#themeToggle").on("click", function () {
    const isDark = $("html").attr("data-theme") === "dark";
    const nextTheme = isDark ? "light" : "dark";
    localStorage.setItem("site-theme", nextTheme);
    applyTheme(nextTheme);
  });

  /* 2. Mobile Navigation Toggle */
  $("#navToggle").on("click", function () {
    $("#navLinks").toggleClass("open");
  });

  /* 3. Active Navigation Link Highlighting */
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  $(".nav-links a").each(function () {
    const linkPage = $(this).attr("href");
    if (linkPage === currentPage) {
      $(this).addClass("active");
    }
  });

  /* 4. Reveal Sections & Animate Skill Bars on Load / Scroll */
  function animateVisibleElements() {
    const windowBottom = $(window).scrollTop() + $(window).height();

    $(".reveal").each(function () {
      const elementTop = $(this).offset().top;
      if (elementTop < windowBottom - 20) {
        $(this).addClass("visible");
      }
    });

    $(".skill-fill").each(function () {
      const $bar = $(this);
      if (!$bar.data("animated") && $bar.offset().top < windowBottom - 10) {
        $bar.css("width", $bar.data("level") + "%");
        $bar.data("animated", true);
      }
    });
  }

  animateVisibleElements();
  $(window).on("scroll", animateVisibleElements);

  /* 5. Interactive Skill Category Filter (Resume Page) */
  $(".filter-btn").on("click", function () {
    const category = $(this).data("filter");
    $(".filter-btn").removeClass("active");
    $(this).addClass("active");

    if (category === "all") {
      $(".skill-item").fadeIn(200);
    } else {
      $(".skill-item").hide();
      $('.skill-item[data-category="' + category + '"]').fadeIn(200);
    }
  });

  /* 6. Print / Save as PDF Trigger */
  $("#printBtn").on("click", function () {
    // Ensure all skill bars are filled before printing
    $(".skill-fill").each(function () {
      $(this).css("width", $(this).data("level") + "%");
    });
    window.print();
  });

  /* 7. Copy Email to Clipboard + Toast Notification */
  let toastTimer = null;
  function showToast(message) {
    const $toast = $("#toast");
    $toast.text(message).addClass("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      $toast.removeClass("show");
    }, 2600);
  }

  $(".copy-email").on("click", function () {
    const email = $(this).data("email");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(
        function () {
          showToast("Copied email: " + email);
        },
        function () {
          showToast("Email: " + email);
        }
      );
    } else {
      const $temp = $("<input>").val(email).appendTo("body").select();
      document.execCommand("copy");
      $temp.remove();
      showToast("Copied email: " + email);
    }
  });

  /* 8. Auto-fill Current Date in Bio-data Declaration */
  const $dateSpan = $("#currentDate");
  if ($dateSpan.length) {
    const today = new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
    $dateSpan.text(today);
  }
});
