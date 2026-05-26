let videoplayers = document.querySelectorAll('.span_cls_expand_slot');
Object.entries(videoplayers).map((object) => {
  object[1].addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector('.sec_cls_slot_1').classList.remove('hero_active');
    const boxes = document.querySelectorAll('[class*="child"]');
    boxes.forEach(box => {
      box.classList.remove('active', 'fade-out');
    });
    //var index = parseInt(e.target.parentElement.classList[1].split('_')[1]);
    var index = parseInt(e.target.closest('[class*="child"]').classList[1].split('_')[1]);
    document.querySelector('#div_id_slotMain').removeAttribute('class');
    //document.querySelector('.' + e.target.parentElement.classList[0]).classList.add('active')
    document.querySelector('#div_id_slotMain').classList.add('div_cls_slotMain', 'active_' + index);
    e.target.closest('[class*="child"]').classList.add('active');
    $('html, body').animate({
      scrollTop: $('.' + e.target.closest('[class*="child"]').classList[0]).offset().top - 40
    }, 500);
    document.querySelector('html').classList.add('videoShow');
    setTimeout(function() {
      document.getElementById('sec_id_isi').classList.add('fixedcollapsed');
    }, 1000);
    if (e.target.closest('[class*="child"]').classList[0] === 'fb-cols') {
      if (e.target.classList[0] === 'open-btn') {
        $('html, body').animate({
          scrollTop:$('#PSxFB').offset().top - 20
        }, 5000);
        setTimeout(function() {
          $("#PSxFB").empty();
        $("#PSxFB").html('');
          $("#PSxFB").load("flippingbook.php");
        }, 2000);
      }
    }
  })
})
let closevideoplayer = document.querySelectorAll('#div_id_slotMain .span_cls_close_slot');
Object.entries(closevideoplayer).map((object) => {
  object[1].addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector('html').classList.remove('videoShow');
    document.querySelector('.sec_cls_slot_1').classList.remove('hero_active');
    document.querySelector('#div_id_slotMain').removeAttribute('class');
    document.querySelector('#div_id_slotMain').classList.add('div_cls_slotMain');
    document.getElementById('sec_id_isi').classList.add('fixedcollapsed');
    const boxes = document.querySelectorAll('[class*="child"]');
    boxes.forEach(box => {
      box.classList.remove('active');
    });
    e.target.closest('[class*="child"]').classList.add('fade-out');
    if (e.target.closest('[class*="child"]').classList[0] === 'fb-cols') {
      setTimeout(function() {
        $("#PSxFB").empty();
        $("#PSxFB").html('');
        document.querySelector('body').classList.remove('peeled', 'turned');
      }, 1000);
    }
  })
})
