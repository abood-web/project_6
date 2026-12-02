const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});


$(".bg_butt1").on("click",function(){
    $(".hed").addClass("bg1");
    $(".hed").removeClass("bg2");
    $(".hed").removeClass("bg3");
    $(".bg_butt1 div").addClass("act");
    $(".bg_butt2 div").removeClass("act");
    $(".bg_butt3 div").removeClass("act");
    

});

$(".bg_butt2").on("click",function(){
    $(".hed").addClass("bg2");
    $(".hed").removeClass("bg1");
    $(".hed").removeClass("bg3");
    $(".bg_butt2 div").addClass("act");
    $(".bg_butt1 div").removeClass("act");
    $(".bg_butt3 div").removeClass("act");

});
$(".bg_butt3").on("click",function(){
    $(".hed").addClass("bg3");
    $(".hed").removeClass("bg1");
    $(".hed").removeClass("bg2");
    $(".bg_butt3 div").addClass("act");
    $(".bg_butt1 div").removeClass("act");
    $(".bg_butt2 div").removeClass("act");
});


$(".formp2 .in1").on("click",function(){
    $(".formp2 .in1").addClass("inp1");
    $(".formp2 .in2").removeClass("inp2");
    $(".formp2 .in3").removeClass("inp3");
});

$(".formp2 .in2").on("click",function(){
    $(".formp2 .in2").addClass("inp2");
    $(".formp2 .in1").removeClass("inp1");
    $(".formp2 .in3").removeClass("inp3");
});

$(".formp2 .in3").on("click",function(){
    $(".formp2 .in3").addClass("inp3");
    $(".formp2 .in1").removeClass("inp1");
    $(".formp2 .in2").removeClass("inp2");
});


// =============================================================================
// إضافات وإصلاحات
// =============================================================================

// ===== رسالة بدل ما الفورم يعمل reload، وللينكات اللي ملهاش صفحة =====
const toast = document.createElement('p');
toast.className = 'demo_toast';
toast.setAttribute('role', 'status');
toast.setAttribute('aria-live', 'polite');
document.body.appendChild(toast);
let toastTimer;

function showToast(text) {
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

document.querySelector('.contact_secp2 form').addEventListener('submit', (e) => {
  e.preventDefault();
  showToast('This is a showcase site, so nothing was sent.');
  e.target.reset();
});

document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href="#"]');
  if (!link) return;
  // الأزرار اللي بتغيّر خلفية الهيدر لينكاتها # فكانت بترجّع الصفحة لفوق، وكودها فوق شغال زي ما هو
  e.preventDefault();
  if (link.closest('.bg_butt')) return;
  showToast('This is a showcase site, so that page does not exist.');
});
