$(document).ready(function(){

    function timer(){
        var timer;
        timer = setTimeout(showPage, 2000);
        $('#loader').delay(1500).fadeOut(500);
        $('#bg').delay(1500).fadeOut(500);
    }

    function showPage(){       
        $('#website').css("display","block");                    
        $('body').css("background-color", "white");
        $('body').css("min-height", "0vh");
    }

    timer();

    function menuButton(){
        var toggle = document.getElementById('toggle');
        toggle.onclick = function(){
            toggle.classList.toggle('active');
        };

    }
     
    menuButton();

    function menuScrolling(){
        $('#check').click(function(){
            if ($(this).prop("checked") == true){
                $('body').css("overflow", "hidden");
            }
            else{
                $('body').css("overflow", "auto");
            }
        });
    }   
    menuScrolling();

    function textareaAuto(){
        $('textarea').each(function () {
            this.setAttribute('style', 'height:' + ('21vw;') + 'overflow-y:hidden;');
          }).on('input', function () {
            this.style.height = '21.2vw';
            this.style.height = (this.scrollHeight) + 'px';
          });
    }
    
    textareaAuto();

    function captcha(){
        var captcha = document.querySelector(".code"),
        reload = document.querySelector(".reload"),
        inputField = document.getElementById('text'),
        check = document.querySelector(".check"),
        statusText = document.querySelector(".status"),
        submit = document.querySelector('.needs-validation');

        //characters possible combinations
        var characters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O',
                    'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', 'a', 'b', 'c', 'd',
                    'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's',
                    't', 'u', 'v', 'w', 'x', 'y', 'z', 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, '!' , '@', '#',
                    '$' , '%', '^', '&' , '*', '(', ')' , '[', ']'];

        //getting random generated captcha through formula
        function getCaptcha(){
            for (let i = 0; i < 6; i++){
                var random = characters[Math.floor(Math.random() * characters.length)];
                captcha.innerText += `${random}`;
            }
        }

        getCaptcha();

        // changing captcha every click
        reload.addEventListener("click", e  =>{
            captcha.innerText = "";
            e.preventDefault();
            getCaptcha();
        });

        let finalCaptcha = inputField.value;

        //display text for corrent and incorrect captcha
        check.addEventListener("click", e =>{
            e.preventDefault();
            statusText.style.display = "block";
            
            if (finalCaptcha == captcha.innerText){
                console.log("good");
                statusText.style.color = "green";
                statusText.innerText = "You are not a robot!";
            }
            
            else{
                statusText.style.color = "#ff0000";
                statusText.innerText = "Captcha not matched. Please try again!";
            }    
        });

        submit.addEventListener('submit', event =>{
            if (finalCaptcha.length == 0){
                event.preventDefault();
                statusText.style.display = "block";
                statusText.style.color = "#ff0000";
                statusText.innerText = "Please fill up the captcha! 😡";
            }
        });
        
    }
    
    captcha();

    //for normal forms input checking
    function checkValid() {
    
        //to get bootstrap class to change for form valid
        var forms = document.querySelectorAll('.needs-validation');
          
        //to add new properties and add the new class 'was-validated' for showing of errors/correct inputs
        Array.prototype.slice.call(forms)
        //to loop over the forms for checking
        .forEach(function (form) {
            form.addEventListener('submit', function (event) {
            if (!form.checkValidity()) {
                //prevent page from refreshing and moving about
                event.preventDefault();

                //prevent propagation of the current event
                event.stopPropagation();
            }
            
            //adding in the new class
            form.classList.add('was-validated');
            }, false);
        });
    }

    checkValid();
   
});

const slideshowImages = document.querySelectorAll(".slideshowContainer .animate");

const nextImageTime = 5000;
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

