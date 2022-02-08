$(document).ready(function(){

    function timer(){
        var timer;
        timer = setTimeout(showPage, 5000);
        $('#loader').delay(5000).fadeOut(500);
        $('#bg').delay(5000).fadeOut(500);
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

