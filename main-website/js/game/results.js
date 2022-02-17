/* Please refer to folder game-idea-test for past commits. Thank you. */

$(document).ready(function () {
    let score = localStorage.getItem("score");

    $("#score").append(score + "/3");

    $("#exit-game").on("click", function(e){
        setTimeout(function(){
            window.location.href = "../../index.html";
        },500
        )
    });
    $("#play-again").on("click", function(e){
        setTimeout(function(){
            window.location.href = "menu.html";
        },500
        )
    });
});