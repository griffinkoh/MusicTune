$(document).ready(function(){
    $('#website').css("display", "none");

    function timer(){
        var timer;
        timer = setTimeout(showPage, 5000);
        $('#loader').fadeOut(5000);
    }

    function showPage(){          
        $('#website').fadeIn();
        $('body').css("background-color", "white");
    }

    timer();
})

