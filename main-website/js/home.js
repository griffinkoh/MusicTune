$(document).ready(function(){

    function timer(){
        var timer;
        timer = setTimeout(showPage, 1000);
        $('#loader').delay(1000).fadeOut(500);
        $('#bg').delay(1000).fadeOut(500);
    }

    function showPage(){       
        $('#website').css("display","block");                    
        $('body').css("background-color", "white");
        $('body').css("min-height", "0vh");
    }

    timer();

    function menuButton(){
        const toggle = document.getElementById('toggle');
        toggle.onclick = function(){
            toggle.classList.toggle('active');
        }

    }
     
    menuButton();

    
    
    
})

const slideshowImages = document.querySelectorAll(".slideshowContainer .animate");

const nextImageTime = 3000;
let imageCounter = 0;

slideshowImages[imageCounter].style.opacity = 1;

setInterval(nextImage, nextImageTime);

function nextImage(){
  //slideshowImages[imageCounter].style.zIndex = -2;
  const counter = imageCounter;
  setTimeout(() => {
    slideshowImages[counter].style.opacity = 0;
  }, 1000);
  imageCounter = (imageCounter + 1) % slideshowImages.length;
  slideshowImages[imageCounter].style.opacity = 1;
  //slideshowImages[imageCounter].style.zIndex = -1;
}