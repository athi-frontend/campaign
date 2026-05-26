$(function () {
  var fp = $("#sec_id_isiContent");
  var myIcon = $("#span_id_isi");

  function isInViewport($this) {
    var elementTop = $this.offset().top;
    var viewportTop = $(window).scrollTop();
    var viewportBottom = viewportTop + $(window).height();
    if (elementTop < viewportBottom == true) {
      fp.addClass("fixedPosition");
      myIcon.addClass("isi-icon-down");
      myIcon.removeClass("span_cls_isi");
      $("body").removeClass("data_content");
    } else {
      fp.removeClass("fixedPosition");
      myIcon.removeClass("isi-icon-down");
      myIcon.addClass("span_cls_isi");
      $("body").addClass("data_content");
    }
  }

  $(window).scroll(function () {
    isInViewport($("#sec_id_isiblock"));
  });

  $(window).on("load", function () {
    isInViewport($("#sec_id_isiblock"));
  });
});

// This is for to show fixed class (25% header instead of 10%)
$(document).ready(function () {
  // Update the top value and add/remove class on scroll
  $("#sec_id_isi").addClass("fixedcollapsed");
  $(window).scroll(function () {
    var scrollTopValue = $(window).scrollTop();
    // Add or remove the 'scrolled' class based on the scroll position
    if (scrollTopValue <= 0) {
      $("#sec_id_isi").addClass("fixedcollapsed");
    } else {
      $("#sec_id_isi").removeClass("fixedcollapsed");
    }
  });
});

//   for + and - isi font buttons
$(document).ready(function () {
  $("#div_id_isi_2").on("click", function () {
    if ($("#span_id_isi").hasClass("span_cls_isi")) {
      $("#sec_id_isi").toggleClass("isi-expand");
      $(".span_cls_isi").toggleClass("isi-icon-down");
      $("html, body").toggleClass("isi-data");
    } else {
      $(window).scrollTop(0);
    }

    if ($("#sec_id_isi").hasClass("relative")) {
      $(window).scrollTop(0);
      $("#sec_id_isi").removeClass("isi-expand");
      $("html, body").removeClass("isi-data");
    }
  });
});
// for isi link
$(".isi-link").on("click", function () {
  // $("#sec_id_isi").removeClass("fixedcollapsed");
  $("#sec_id_isi").addClass("relative");
});
// on scroll we are removing relative class for isi
$(document).ready(function () {
  $(window).scroll(function () {
    // $(".span_cls_isi").removeClass("d-none");
    $(".sec_cls_footer").removeClass("footer-relative");
    if ($("body #sec_id_isiContent").hasClass("fixedPosition")) {
      // Remove the classToRemove
      $("#sec_id_isi").removeClass("relative");
    }
  });
});

// for disable ctrl-click for isi header link
$(document).ready(function () {
  $(".isi-link").on("click", function (e) {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const targetDiv = document.getElementById("div_id_isi"); // Get the target div
      if (targetDiv) {
        $("#sec_id_isi").addClass("relative");
        targetDiv.scrollIntoView({ behavior: "smooth" });
        targetDiv.scrollIntoView({ behavior: "auto" });
      }
    }
  });
});

// close video
$(document).ready(function () {
  $("#span_id_expand_slot_2, #span_id_close_slot_3, #span_id_expand_slot_3, #span_id_close_slot4").on("click", function (e) {
    $("#sec_id_isi").addClass("relative");
    // $(".span_cls_isi").addClass("d-none");
    $("#span_id_isi").addClass("isi-icon-down");
    // $("#span_id_isi").addClass("span_cls_isi");
    $(".sec_cls_footer").addClass("footer-relative");
  });

  $(".span_cls_expand_slot").on("click", function (e) {
    $("#sec_id_isi").removeClass("relative");
    // $(".span_cls_isi").addClass("d-none");
    $("#span_id_isi").removeClass("isi-icon-down");
    // $("#span_id_isi").addClass("span_cls_isi");
    $(".sec_cls_footer").removeClass("footer-relative");
  });
});

// if isipopup - open header isi
$(".isi-link").on("click", function () {
  if ($("body").hasClass("isi-data")) {
    $("#sec_id_isi").toggleClass("isi-expand");
    $(".span_cls_isi").toggleClass("isi-icon-down");
    $("body").toggleClass("isi-data");
  }
});

