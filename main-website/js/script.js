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

    function menuScrolling(){
        $('#check').click(function(){
            if ($(this).prop("checked") == true){
                $('body').css("overflow", "hidden")
            }
            else{
                $('body').css("overflow", "auto")
            }
        })
    }   
    menuScrolling();

    $('textarea').each(function () {
        this.setAttribute('style', 'height:' + ('60') + 'px;overflow-y:hidden;');
      }).on('input', function () {
        this.style.height = "0px";
        this.style.height = (this.scrollHeight) + 'px';
      });
})

const slideshowImages = document.querySelectorAll(".slideshowContainer .animate");

const nextImageTime = 3000;
let imageCounter = 0;

//to show an image by making it appear for a period of time
slideshowImages[imageCounter].style.opacity = 1;

//to set time for next image to show 3000 = 3sec
setInterval(nextImage, nextImageTime);

function nextImage(){
  const counter = imageCounter;
  setTimeout(() => {
    //to make prev photo disappear and next one appear
    //1000 = 1sec for fading of picture
    slideshowImages[counter].style.opacity = 0;
    }, 1000);
  imageCounter = (imageCounter + 1) % slideshowImages.length;
  slideshowImages[imageCounter].style.opacity = 1;
}

