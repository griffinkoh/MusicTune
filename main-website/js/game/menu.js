/* Please refer to folder game-idea-test for past commits. Thank you. */

$(document).ready(function () {

    var gameChoice = "";
    var genreChoice = "";
    var difficultyChoice = "";

    $('.game-choice').on('click', function() {
        $(".game-choice").css("background-color", "white");
        $(".game-choice").css("box-shadow", "2px 2px #f8f8f8");
        $("#" + this.id).css("background-color", "#b8f0c5");
        $("#" + this.id).css("box-shadow", "2px 2px #b8f0c5");
        gameChoice = this.id;
    });
    $('.genre-choice').on('click', function() {
        $(".genre-choice").css("background-color", "white");
        $(".genre-choice").css("box-shadow", "2px 2px #f8f8f8");
        $("#" + this.id).css("background-color", "#b8f0c5");
        $("#" + this.id).css("box-shadow", "2px 2px #b8f0c5");
        genreChoice = this.id;
    });
    $('.difficulty-choice').on('click', function() {
        $(".difficulty-choice").css("background-color", "white");
        $(".difficulty-choice").css("box-shadow", "2px 2px #f8f8f8");
        $("#" + this.id).css("background-color", "#b8f0c5");
        $("#" + this.id).css("box-shadow", "2px 2px #b8f0c5");
        difficultyChoice = this.id;
    });

    $('.start-game-btn').on('click', function() {
       
       localStorage.setItem("game-choice", gameChoice);
       localStorage.setItem("genre-choice", genreChoice);
       localStorage.setItem("difficulty-choice", difficultyChoice);
       localStorage.setItem("score", 0);
       
       if(gameChoice != "" && genreChoice != "" && difficultyChoice != ""){
            setTimeout(function(){
                window.location.href = "game.html";
            },1000)
       }else{
            $(".prompt").css("visibility", "visible");
       };   
       
    });

});