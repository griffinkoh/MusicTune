$(document).ready(function(){

    function timer(){
        var timer;
        timer = setTimeout(showPage, 5000);
        $('#loader').fadeOut(5000);
        $("#bg").fadeOut(5000);
    }

    function showPage(){        
        $('#website').attr("display", "visible")  
        $('#website').fadeIn();
        $('body').css("background-color", "white");
    }

    timer();
})

