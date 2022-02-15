$(document).ready(function () {

    /* RapidAPI spotify API 
        x-rapidapi-key = "c2d87869c9msha21d11c122cd6d0p109516jsn2e86939e37a8" (main key)
        x-rapidapi-key = "8502f9774bmsh06f9491ebc802a4p18cdebjsn7b68fa294a22" (backup key)
        x-rapidapi-key = "8b9de6f867mshc0584658a6a6693p161606jsn1487b15bea77" (backup key)
    */

    // restDB songs x-apikey = "6205ab791b941c73ff397a5c" 

    
    let songList = [
        {   
            "title": "Faded",
            "genre": "Electronic/Dance",
            "id": "698ItKASDavgwZ3WjaWjtz"
        }, 
        {   
            "title": "Play",
            "genre": "Electronic/Dance",
            "id": "4jp4Z02kzzg8gK0NmDGgml"
        },
        {
            "title": "Bad Habits - MEDUZA Remix",
            "genre": "Electronic/Dance",
            "id": "12N23tQKmfGcEO0z8ObwtM"
        },
        {
            "title": "Lose Control",
            "genre": "Electronic/Dance",
            "id": "7CHi4DtfK4heMlQaudCuHK"
        },
        {
            "title": "Down",
            "genre": "Electronic/Dance",
            "id": "6nQZG4G0vIrQWaCGbqHCQn"
        },
        {
            "title": "On My Way",
            "genre": "Electronic/Dance",
            "id": "3BomnHfqKZCdPJC9bkGBjE"
        },
        {
            "title": "Takeaway",
            "genre": "Electronic/Dance",
            "id": "3g0mEQx3NTanacLseoP0Gw"
        },
        {
            "title": "Lily",
            "genre": "Electronic/Dance",
            "id": "0lks2Kt9veMOFEAPN0fsqN"
        }, 
        {
            "title": "Darkside",
            "genre": "Electronic/Dance",
            "id": "6SRWhUJcD2YKahCwHavz3X"
        },
        {
            "title": "Alone",
            "genre": "Electronic/Dance",
            "id": "0JiVRyTJcJnmlwCZ854K4p"
        },
        {
            "title": "Freedom! '90",
            "genre": "Pop",
            "id": "14QrhcQmNMpq1RkpewApWb"
        },
        {
            "title": "La Da Dee",
            "genre": "Pop",
            "id": "0ccwMrlZONy5yXrirq7lTe"
        },
        {
            "title": "Snowman",
            "genre": "Pop",
            "id": "7uoFMmxln0GPXQ0AcCBXRq"
        },
        {
            "title": "STAY (with Justin Bieber)",
            "genre": "Pop",
            "id": "3rKYiySCDMUKTw5kGVVhaa"
        },
        {   
            "title": "Happier Than Ever",
            "genre": "Pop",
            "id": "4RVwu0g32PAqgUiJoXsdF8"
        },
        {   
            "title": "Maps",
            "genre": "Pop",
            "id": "4gbVRS8gloEluzf0GzDOFc"
        },
        {
            "title": "How A Heart Unbreaks",
            "genre": "Pop",
            "id": "6JMOLYqYFrxeq46k0OYfWX"
        },
        {
            "title": "Love Myself",
            "genre": "Pop",
            "id": "36phXHOKx8rO7CMp2vNX4x"
        },
        {
            "title": "Unstoppable",
            "genre": "Pop",
            "id": "4W7uMjg5a9ZqgNZzpY6ekk"
        },
        {
            "title": "Cheap Thrills",
            "genre": "Pop",
            "id": "5KM3PHkYS0H4RKVI0zBShC"
        },
        {
            "title": "Venom - Music From The Motion Picture",
            "genre": "Hip Hop/Rap",
            "id": "3kpYJjvM8Ja6btr5hEJLWc"
        },
        {
            "title": "Face Off",
            "genre": "Hip Hop/Rap",
            "id": "0M5igzLuVkGfr76ezrAZI3"
        },
        {
            "title": "Ultimate",
            "genre": "Hip Hop/Rap",
            "id": "6R0GRYk2vs2XuBVemYK5YZ"
        },
        {
            "title": "INDUSTRY BABY (feat. Jack Harlow)",
            "genre": "Hip Hop/Rap",
            "id": "27NovPIUIRrOZoCHxABJwK"
        },
        {
            "title": "RAPSTAR",
            "genre": "Hip Hop/Rap",
            "id": "43PGPuHIlVOc04jrZVh9L6"
        },
        {
            "title": "XO Tour Llif3",
            "genre": "Hip Hop/Rap",
            "id": "7GX5flRQZVHRAGd6B4TmDO"
        },
        {
            "title": "Spiral",
            "genre": "Hip Hop/Rap",
            "id": "2YMCSqTmBTtcYA8dyUCvbT"
        },
        {
            "title": "Me Vs Me",
            "genre": "Hip Hop/Rap",
            "id": "1lUTmmPMAsxZBR2iK9CKDF"
        },
        {
            "title": "Godzilla (feat. Juice WRLD)",
            "genre": "Hip Hop/Rap",
            "id": "7FIWs0pqAYbP91WWM0vlTQ"
        },
        {
            "title": "Rap God",
            "genre": "Hip Hop/Rap",
            "id": "6r027Faonff84hxFMjMbIH"
        }
        
    ]; // id, title and genre of songs to be use, id to be use to search for more data of songs using spotify api

    let titleList = [];
    let linkList = [];

    // lists of songs in their respective genres
    let popList = []; // pop songs
    let rockList = []; // rock songs
    let edList = []; // electronic/dance songs

    let questionList = [];
    
    // var dataList = [
    //     {
    //         "song-title": titleList[0],
    //         "link": linkList[0],
    //         "genre": songList[0].genre,
    //         "songs-question": "What song is this?",
    //         "songs-opt1": "Faded",
    //         "songs-opt2": "Alone",
    //         "songs-opt3": "Darkside" ,
    //         "songs-opt4": "Play",
    //         "songs-answer": "Faded",
    //         "lyrics-question": ,
    //         "lyrics-opt1": ,
    //         "lyrics-opt2" : ,
    //         "lyrics-opt3" ,
    //         "lyrics-opt4": ,
    //         "lyrics-answer": ,
    //         "easy-hint": ,
    //         "medium-hint": ,
    //         "hard-hint": 
    //     },
    //     {
    //         "song-title": titleList[1], 
    //         "link": linkList[1], 
    //         "genre": songList[1].genre, 
    //         "question": "What song is this?",  
    //         "opt1": "Sing me to sleep",
    //         "opt2": "Alone",
    //         "opt3": "Diamond Heart",
    //         "opt4": "Play",
    //         "answer": "Play",
    //         "hint": "No Hint"
    //     },
    //     {
    //         "song-title": titleList[2], 
    //         "link": linkList[2], 
    //         "genre": songList[2].genre, 
    //         "question": "What song is this?",  
    //         "opt1": "Bad Habits",
    //         "opt2": "Alone",
    //         "opt3": "Diamond Heart",
    //         "opt4": "Shivers",
    //         "answer": "Shivers",
    //         "hint": "No Hint"
    //     },
    //     {
    //         "song-title": titleList[3], 
    //         "link": linkList[3], 
    //         "genre": songList[3].genre, 
    //         "question": "What song is this?",  
    //         "opt1": "Darkside",
    //         "opt2": "Believer",
    //         "opt3": "One Last Time",
    //         "opt4": "Shivers",
    //         "answer": "One Last Time",
    //         "hint": "No Hint"
    //     },
    //     {
    //         "song-title": titleList[4], 
    //         "link": linkList[4], 
    //         "genre": songList[4].genre, 
    //         "question": "What song is this?",  
    //         "opt1": "Alone",
    //         "opt2": "Diamond Heart",
    //         "opt3": "One Last Time",
    //         "opt4": "Shivers",
    //         "answer": "Alone",
    //         "hint": "No Hint"
    //     },
    //     {
    //         "song-title": titleList[5], 
    //         "link": linkList[5], 
    //         "genre": songList[5].genre, 
    //         "question": "What song is this?",  
    //         "opt1": "Thinking Out Loud",
    //         "opt2": "Believer",
    //         "opt3": "Darkside",
    //         "opt4": "Heathens",
    //         "answer": "Darkside",
    //         "hint": "No Hint"
    //     },
    //     {
    //         "song-title": titleList[6], 
    //         "link": linkList[6], 
    //         "genre": songList[6].genre, 
    //         "question": "What song is this?",  
    //         "opt1": "Believer",
    //         "opt2": "Pressure",
    //         "opt3": "Thinking Out Loud",
    //         "opt4": "Heathens",
    //         "answer": "Thinking Out Loud",
    //         "hint": "No Hint"
    //     },
    //     {
    //         "song-title": titleList[7], 
    //         "link": linkList[7], 
    //         "genre": songList[7].genre, 
    //         "question": "What song is this?",  
    //         "opt1": "Shivers",
    //         "opt2": "Pressure",
    //         "opt3": "One Last Time",
    //         "opt4": "Believer",
    //         "answer": "Believer",
    //         "hint": "No Hint"
    //     },
    //     {
    //         "song-title": titleList[8], 
    //         "link": linkList[8], 
    //         "genre": songList[8].genre, 
    //         "question": "What song is this?",  
    //         "opt1": "Faded",
    //         "opt2": "Heathens",
    //         "opt3": "Play",
    //         "opt4": "Believer",
    //         "answer": "Heathens",
    //         "hint": "No Hint"
    //     },
    //     {
    //         "song-title": titleList[9], 
    //         "link": linkList[9], 
    //         "genre": songList[9].genre, 
    //         "question": "What song is this?",  
    //         "opt1": "Shivers",
    //         "opt2": "Pressure",
    //         "opt3": "One Last Time",
    //         "opt4": "Believer",
    //         "answer": "Pressure",
    //         "hint": "No Hint"
    //     },
    //     {
    //         "song-title": titleList[10], 
    //         "link": linkList[10], 
    //         "genre": songList[10].genre, 
    //         "question": "What song is this?",  
    //         "opt1": "Darkside",
    //         "opt2": "Believer",
    //         "opt3": "Easy On Me",
    //         "opt4": "Shivers",
    //         "answer": "Easy On Me",
    //         "hint": "No Hint"
    //     },
    //     {
    //         "song-title": titleList[11], 
    //         "link": linkList[11], 
    //         "genre": songList[11].genre, 
    //         "question": "What song is this?",  
    //         "opt1": "Thinking Out Loud",
    //         "opt2": "My Life",
    //         "opt3": "Darkside",
    //         "opt4": "Heathens",
    //         "answer": "My Life",
    //         "hint": "No Hint"
    //     }

    // ];
    
    function refreshdataList(dataList, titleList, linkList){
        for (let i = 0; i < dataList.length; i++) {
            dataList[i]['song-title'] =  titleList[i];
            dataList[i].link = linkList[i];
        }
    }

    function getSong(url){

        const settings = {
            "async": true,
            "crossDomain": true,
            "url": url,
            "method": "GET",
            "headers": {
                "x-rapidapi-host": "spotify23.p.rapidapi.com",
                "x-rapidapi-key": "c2d87869c9msha21d11c122cd6d0p109516jsn2e86939e37a8"
            }
        };
        
        $.ajax(settings).done(function (response) {
            console.log(response);
            for (let i = 0; i < response.tracks.length; i++) {
                titleList.push(response.tracks[i].name);
                linkList.push(response.tracks[i].preview_url);
                refreshdataList(dataList, titleList, linkList);
                addQuestion(dataList[i]); // add data to song API  
            }
        });
    }

    // to create links for use in GET requests, parameter 'index' is index of id of songs in songList, 
    // parameter 'number' is songs to retrieve only accept inputs either an index or 'all'
    function getLink(number, index, songList){

        var url = "https://spotify23.p.rapidapi.com/tracks/?ids=";
        
        for (let i = 0; i < songList.length; i++) {

            if(number != "all"){
                url = url.concat(songList[index].id)
                break;
            }
            else{
                if(i == 0){
                    url = url.concat(songList[i].id);
                }
                else{
                    url = url.concat("%2C", songList[i].id);
                }
            }
            
        }
        getSong(url);
    }

    function addQuestion(data){
  
        var jsondata = data;
        var settings = {
        "async": true,
        "crossDomain": true,
        "url": "https://songs-d601.restdb.io/rest/songs-storage",
        "method": "POST",
        "headers": {
            "content-type": "application/json",
            "x-apikey": "6205ab791b941c73ff397a5c",
            "cache-control": "no-cache"
        },
        "processData": false,
        "data": JSON.stringify(jsondata)
        }

        $.ajax(settings).done(function (response) {
            console.log(response);
        });
    }

    function getQuestions(genre, dataList){
        var settings = {
            "async": true,
            "crossDomain": true,
            "url": "https://songs-d601.restdb.io/rest/songs-storage",
            "method": "GET",
            "headers": {
            "content-type": "application/json",
            "x-apikey": "6205ab791b941c73ff397a5c",
            "cache-control": "no-cache"
            }
        }
        
        $.ajax(settings).done(function (response) {
            console.log(response);
            dataList = response;
            
            popList = [];
            rockList = [];
            edList = [];

            for (let i = 0; i < songList.length; i++) {
                if(response[i].genre == "Pop"){
                    popList.push(response[i]);
                }else if(response[i].genre == "Rock"){
                    rockList.push(response[i]);
                }else if(response[i].genre == "Electronic/Dance"){
                    edList.push(response[i]);
                }

                if(i == songList.length - 1){
                    chooseQuestions(genre, dataList, questionList);
                }
            }

            var answerList = [];
            for (let i = 0; i < questionList.length; i++) {
                
                answerList.push([questionList[i].answer]);
                var q = i + 1;
                $("#q" + q + "-music").attr("src", questionList[i].link);
                $("#q" + q + "-question").text(questionList[i].question);

                for (let j = 0; j < 4; j++) {
                    var id = "";
                    var o = j + 1;
                    id = id.concat("#", "q", q ,"-opt", o); 
                    var option = "";
                    option = option.concat("opt", o);
                    $(id).html(questionList[i][option]);
                }
                
                $(".hint-content p#content").html(questionList[i].hint);
            }
            $('#bg').hide();
            $('#website').show(); 
        });
        
    }

    function chooseQuestions(genre, dataList, questionList){

        // to clone list and prevent original list from being modified when clone list is modified
        let popListClone = JSON.parse(JSON.stringify(popList)); 
        let rockListClone = JSON.parse(JSON.stringify(rockList));
        let edListClone = JSON.parse(JSON.stringify(edList));

        while(questionList.length != 3) {
            var random = Math.floor(Math.random() * dataList.length);
            
            if(genre == "Pop"){
                random = Math.floor(Math.random() * popListClone.length);
                questionList.push(popListClone[random]);
                popListClone.splice(random, 1);
            }else if(genre == "Rock"){
                random = Math.floor(Math.random() * rockListClone.length);
                questionList.push(rockListClone[random]);
                rockListClone.splice(random, 1);
            }else if(genre == "Electronic/Dance"){
                random = Math.floor(Math.random() * edListClone.length);
                questionList.push(edListClone[random]);
                edListClone.splice(random, 1);
            }
        };
        console.log(questionList);
    }


    function calculateScore(){
        let totalScore = 0;
        const selectedOptions = [q1SelectedOption, q2SelectedOption, q3SelectedOption];
        for(let i = 0; i < 3; i++){
            var option = questionList[i][selectedOptions[i].slice(-4)];
            var correctOption = questionList[i].answer;
            if(option == correctOption){
                totalScore += 1;
            }
        }
        localStorage.setItem("score", totalScore);
    }
    
    function countdown(seconds){
        var mins = Math.floor(seconds/60);
        var s = seconds - (mins * 60); 
        var timer = "";
        if(s.toString().length == 1){
            timer = timer.concat("0",mins, " : 0", s);
        }
        else{
            timer = timer.concat("0",mins, " : ", s);
        }

        var timeLeft = "Time left: ";
        timeLeft = timeLeft.concat(timer);
        $("#countdown p").text(timeLeft);
        
        if(s == 0){
            s = 59;
        }

        if(seconds > 0){
            seconds -= 1;
            setTimeout(function(){
                console.log(timer);
                countdown(seconds);
            },1000)
        }

        if(seconds == 0){
            calculateScore();
            setTimeout(function(){
                window.location.href = "results.html";
            },500)
        }
        
    }




    // Player's option
    let q1SelectedOption = "";
    let q2SelectedOption = "";
    let q3SelectedOption = "";  

    $('.options.q1').on('click', function() {
        $(".options.q1").css("background-color", "white");
        $(".options.q1").css("box-shadow", "2px 2px #f8f8f8");
        $("#" + this.id).css("background-color", "#b8f0c5");
        $("#" + this.id).css("box-shadow", "2px 2px #b8f0c5");
        q1SelectedOption = this.id;
    });
    $('.options.q2').on('click', function() {
        $(".options.q2").css("background-color", "white");
        $(".options.q2").css("box-shadow", "2px 2px #f8f8f8");
        $("#" + this.id).css("background-color", "#b8f0c5");
        $("#" + this.id).css("box-shadow", "2px 2px #b8f0c5");
        q2SelectedOption = this.id;
    });
    $('.options.q3').on('click', function() {
        $(".options.q3").css("background-color", "white");
        $(".options.q3").css("box-shadow", "2px 2px #f8f8f8");
        $("#" + this.id).css("background-color", "#b8f0c5");
        $("#" + this.id).css("box-shadow", "2px 2px #b8f0c5");
        q3SelectedOption = this.id;
    });

    var click = 0;
    $(".hint-button").on('click', function() {
        var id = this.id.slice(0,3);
        id = id.concat("hint-content")
        var questionId = this.id.slice(0,2);
        if(click == 0){
            $("#" + questionId).hide();
            $("#" + id).show();
            click = 1;
        }else if(click == 1){
            $("#" + questionId).show();
            $("#" + id).hide();
            click = 0;
        }
        
    })

    $(".hint-content").on('click', function() {
        var id = this.id.slice(0,3);
        var questionId = this.id.slice(0,2);
        $("#" + this.id).hide();
        $("#" + questionId).show();
    })

    $('audio').on('play', function(){
        const selectedId = this.id; 

        for(let i = 0; i < $('audio').length; i++){
            let music = $('audio')[i];
            let id = $(music).attr("id");

            if(id != selectedId){
                $('#' + id).trigger("pause");
            }
        }
    })
    
    // Format data from local storage and add to relevant parts
    let gameChoice = localStorage.getItem("game-choice");
    let genreChoice = localStorage.getItem("genre-choice");
    let difficultyChoice = localStorage.getItem("difficulty-choice")
    
    let gameArray = gameChoice.split('-');
    gameChoice = "";
    for (let i = 0; i < gameArray.length; i++) {
        gameArray[i] = gameArray[i].charAt(0).toUpperCase() + gameArray[i].slice(1);
        if(i != 0){
            gameChoice = gameChoice.concat(" ");
        }
        gameChoice = gameChoice.concat(gameArray[i]);
    } 
    
    if(genreChoice == "ed"){
        genreChoice = "Electronic/Dance";
    }else{
        genreChoice = genreChoice.charAt(0).toUpperCase() + genreChoice.slice(1);
    }

    difficultyChoice = difficultyChoice.charAt(0).toUpperCase() + difficultyChoice.slice(1);

    $("#game-choice-name").text(gameChoice);
    $("#difficulty-choice-name").text(difficultyChoice);
    $("#genre-choice-name").text(genreChoice);
    

    /*Calculate Score*/
    $("#game-submit-btn").on("click", function(e){
        e.preventDefault()
        calculateScore();

        setTimeout(function(){
            window.location.href = "results.html";
        },500)
        
    });
    
    getLink('all', 0, songList);
    $('#website').hide();
    $(".hint-content").hide();
    //getQuestions(genreChoice, dataList, popList, rockList, edList);

    // if(difficultyChoice == "Easy"){
    //     countdown(180);
    // }else if(difficultyChoice == "Medium"){
    //     countdown(120);
    // }else{
    //     countdown(60);
    // }   
    
});