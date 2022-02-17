/* Please refer to folder game-idea-test for past commits. Thank you. */

$(document).ready(function () {
    let score = localStorage.getItem("score");

    $("#score").append(score + "/3");
});