(function($) {

  "use strict";

  //  SWIPER 
  var initSwiper = function() {
    new Swiper(".main-swiper", {
      speed: 600,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
    });
  }

  //  MODAL PRODUCT
  var initProductModal = function() {
    const viewButtons = document.querySelectorAll('.product-view-btn');
    if (!viewButtons.length) return;

    viewButtons.forEach(btn => {
      btn.addEventListener('click', e => {
        e.preventDefault();
        const card = btn.closest('.product-card');
        if (!card) return;

        const img = card.querySelector('img')?.src || '';
        const name = card.querySelector('.product-name')?.textContent || '';
        const weight = card.querySelector('.product-weight')?.textContent || '';
        const price = card.querySelector('.product-price')?.textContent || '';

        document.getElementById('modal-product-img').src = img;
        document.getElementById('modal-product-name').textContent = name;
        document.querySelector('.modal-product-weight').textContent = weight;
        document.querySelector('.modal-product-price').textContent = price;

        MicroModal.show('modal-product');
      });
    });
  }

  //  INIT 
  $(document).ready(function() {
    initSwiper();
    initProductModal();
  });

  document.addEventListener('close.micromodal', () => {
  if (document.activeElement && document.activeElement.closest('.modal')) {
    document.activeElement.blur();
  }
});

})(jQuery);
