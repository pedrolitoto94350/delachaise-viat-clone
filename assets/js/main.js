$(document).ready(function () {
// Init WOW.js and get instance
var wow = new WOW();
wow.init();
$(window).scroll(function(){ 
  var wintop = $(this).scrollTop(); 
    if ($(window).scrollTop() > 500) {
            $('.menubox').addClass('fixed');
        }
		else if (window.matchMedia('(min-width: 768px)').matches) {
            $('.menubox').removeClass('fixed');
          $('.fixedbutton .btnmenu').removeClass('active');
}
   });
});