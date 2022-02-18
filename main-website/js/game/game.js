/* Please refer to folder game-idea-test for past commits. Thank you. 

This file was originally named script.js in folder game-idea-test, to view previous commits to this file, please click on Blame or 
view the repository before 16 Feb 2022 and before commit message "Renamed script.js to game.js".
I apologise for any inconvenience caused. Thank you.*/

$(document).ready(function () {

    /* RapidAPI spotify API 
        x-rapidapi-key = "c2d87869c9msha21d11c122cd6d0p109516jsn2e86939e37a8" (main key)
        x-rapidapi-key = "8502f9774bmsh06f9491ebc802a4p18cdebjsn7b68fa294a22" (backup key)
        x-rapidapi-key = "8b9de6f867mshc0584658a6a6693p161606jsn1487b15bea77" (backup key)
    */

    // restDB songs x-apikey = "6205ab791b941c73ff397a5c" 

    
    // data of songs to use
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
            "id": "5PjdY0CKGZdEuoNab3yDmX"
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
            "title": "Shivers",
            "genre": "Pop",
            "id": "50nfwKoDiSYg8zOCREWAm5"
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
    let albumList = [];
    let artistsList = [];

    // lists of songs in their respective genres
    let popList = []; // pop songs
    let hrList = []; // hip hop/rap songs
    let edList = []; // electronic/dance songs

    let questionList = [];
    
    function getArtists(i){
            var artists = "";
            artists = artists.concat("Artist(s): ", JSON.stringify(artistsList[i]));
            return artists;
    }

    // data for questions
    // hard hint will contain the name of the photo that will be use
    var dataList = [
        {
            "song-title": titleList[0],
            "link": linkList[0],
            "genre": songList[0].genre,
            "album-cover": albumList[0],   
            "songs-question": "What song is this?",
            "songs-opt1": "Down",
            "songs-opt2": "Faded",
            "songs-opt3": "Lily",
            "songs-opt4": "Takeaway",
            "songs-answer": "Faded",
            "lyrics-question": "These _________ never met what I needed",
            "lyrics-opt1": "deep waters",
            "lyrics-opt2" : "shallow waters",
            "lyrics-opt3": "sour water",
            "lyrics-opt4": "alkaline water",
            "lyrics-answer": "shallow waters",
            "songs-easy-hint": "F_____",
            "lyrics-easy-hint": "s_____ waters",
            "medium-hint": getArtists(0),
            "hard-hint": "faded.jpg"
        },
        {
            "song-title": titleList[1],
            "link": linkList[1],
            "genre": songList[1].genre,
            "album-cover": albumList[1],   
            "songs-question": "What song is this?",
            "songs-opt1": "Darkside",
            "songs-opt2": "Alone",
            "songs-opt3": "Takeaway",
            "songs-opt4": "Play",
            "songs-answer": "Play",
            "lyrics-question": "You _________ me",
            "lyrics-opt1": "with",
            "lyrics-opt2" : "play for",
            "lyrics-opt3": "played for",
            "lyrics-opt4": "play with",
            "lyrics-answer": "played for",
            "songs-easy-hint": "P_____",
            "lyrics-easy-hint": "p_____ for",
            "medium-hint": getArtists(1),
            "hard-hint": "play.jpg"
        },
        {
            "song-title": titleList[2],
            "link": linkList[2],
            "genre": songList[2].genre,
            "album-cover": albumList[2],   
            "songs-question": "What song is this?",
            "songs-opt1": "Bad Habits - MEDUZA Remix",
            "songs-opt2": "Bad Habits",
            "songs-opt3": "Lose Control",
            "songs-opt4": "Down",
            "songs-answer": "Bad Habits - MEDUZA Remix",
            "lyrics-question": "It started _________",
            "lyrics-opt1": "all the lies",
            "lyrics-opt2" : "under the lights",
            "lyrics-opt3": "under the night",
            "lyrics-opt4": "under neon lights",
            "lyrics-answer": "under neon lights",
            "songs-easy-hint": "B_____",
            "lyrics-easy-hint": "under _____ lights",
            "medium-hint": getArtists(2),
            "hard-hint": "bad-habits.jpg"
        },
        {
            "song-title": titleList[3],
            "link": linkList[3],
            "genre": songList[3].genre,
            "album-cover": albumList[3],   
            "songs-question": "What song is this?",
            "songs-opt1": "Takeaway",
            "songs-opt2": "Lose Control",
            "songs-opt3": "Faded",
            "songs-opt4": "On My Way",
            "songs-answer": "Lose Control",
            "lyrics-question": "When I lose control (I need your _________, ah)",
            "lyrics-opt1": "help",
            "lyrics-opt2" : "patience",
            "lyrics-opt3": "luck",
            "lyrics-opt4": "love",
            "lyrics-answer": "love",
            "songs-easy-hint": "L_____",
            "lyrics-easy-hint": "l_____",
            "medium-hint": getArtists(3),
            "hard-hint": "lose-control.jpg"
        },
        {
            "song-title": titleList[4],
            "link": linkList[4],
            "genre": songList[4].genre,
            "album-cover": albumList[4],   
            "songs-question": "What song is this?",
            "songs-opt1": "Down",
            "songs-opt2": "Bad Habits - MEDUZA Remix",
            "songs-opt3": "Alone",
            "songs-opt4": "Play",
            "songs-answer": "Down",
            "lyrics-question": "Even if the sky is falling down _________",
            "lyrics-opt1": "You'll be my only",
            "lyrics-opt2" : "let it be",
            "lyrics-opt3": "You be my only",
            "lyrics-opt4": "Come on",
            "lyrics-answer": "You'll be my only",
            "songs-easy-hint": "__o___",
            "lyrics-easy-hint": "_____ be my only",
            "medium-hint": getArtists(4),
            "hard-hint": "down.jpg"
        },
        {
            "song-title": titleList[5],
            "link": linkList[5],
            "genre": songList[5].genre,
            "album-cover": albumList[5],   
            "songs-question": "What song is this?",
            "songs-opt1": "Play",
            "songs-opt2": "Faded",
            "songs-opt3": "On My Way",
            "songs-opt4": "Darkside",
            "songs-answer": "On My Way",
            "lyrics-question": "I've never been so _________",
            "lyrics-opt1": "far away",
            "lyrics-opt2" : "fire away",
            "lyrics-opt3": "wide awake",
            "lyrics-opt4": "fine awake",
            "lyrics-answer": "wide awake",
            "songs-easy-hint": "_____y",
            "lyrics-easy-hint": "_____ awake",
            "medium-hint": getArtists(5),
            "hard-hint": "on-my-way.jpg"
        },
        {
            "song-title": titleList[6],
            "link": linkList[6],
            "genre": songList[6].genre,
            "album-cover": albumList[6],   
            "songs-question": "What song is this?",
            "songs-opt1": "Takeaway",
            "songs-opt2": "On My Way",
            "songs-opt3": "Play",
            "songs-opt4": "Alone",
            "songs-answer": "Takeaway",
            "lyrics-question": "Even if I'm _________",
            "lyrics-opt1": "not here to stay",
            "lyrics-opt2" : "not here to play",
            "lyrics-opt3": "here to stay",
            "lyrics-opt4": "leaving",
            "lyrics-answer": "not here to stay",
            "songs-easy-hint": "_____way",
            "lyrics-easy-hint": "not here to _____",
            "medium-hint": getArtists(6),
            "hard-hint": "takeaway.jpg"
        },
        {
            "song-title": titleList[7],
            "link": linkList[7],
            "genre": songList[7].genre,
            "album-cover": albumList[7],   
            "songs-question": "What song is this?",
            "songs-opt1": "Down",
            "songs-opt2": "Play",
            "songs-opt3": "Takeaway",
            "songs-opt4": "Lily",
            "songs-answer": "Lily",
            "lyrics-question": "Everything _________",
            "lyrics-opt1": "you let go",
            "lyrics-opt2" : "want in gold",
            "lyrics-opt3": "you want in gold",
            "lyrics-opt4": "you've been thinking of",
            "lyrics-answer": "you want in gold",
            "songs-easy-hint": "_____ly",
            "lyrics-easy-hint": "gold",
            "medium-hint": getArtists(7),
            "hard-hint": "lily.png"
        },
        {
            "song-title": titleList[8],
            "link": linkList[8],
            "genre": songList[8].genre,
            "album-cover": albumList[8],   
            "songs-question": "What song is this?",
            "songs-opt1": "Faded",
            "songs-opt2": "On My Way",
            "songs-opt3": "Darkside",
            "songs-opt4": "Lose Control",
            "songs-answer": "Darkside",
            "lyrics-question": "_________ dark side",
            "lyrics-opt1": "We live on the",
            "lyrics-opt2" : "Falling into the",
            "lyrics-opt3": "Fall into the",
            "lyrics-opt4": "Join the",
            "lyrics-answer": "Fall into the",
            "songs-easy-hint": "__s___",
            "lyrics-easy-hint": "F_____",
            "medium-hint": getArtists(8),
            "hard-hint": "darkside.png"
        },
        {
            "song-title": titleList[9],
            "link": linkList[9],
            "genre": songList[9].genre,
            "album-cover": albumList[9],   
            "songs-question": "What song is this?",
            "songs-opt1": "Play",
            "songs-opt2": "Lose Control",
            "songs-opt3": "Alone",
            "songs-opt4": "Faded",
            "songs-answer": "Alone",
            "lyrics-question": "Anywhere, whenever _________",
            "lyrics-opt1": "At last, we are together",
            "lyrics-opt2" : "At least we are still together",
            "lyrics-opt3": "Apart, still together",
            "lyrics-opt4": "Apart, but still together",
            "lyrics-answer": "Apart, but still together",
            "songs-easy-hint": "___e__",
            "lyrics-easy-hint": "Apart _____",
            "medium-hint": getArtists(9),
            "hard-hint": "alone.jpg"
        },
        {
            "song-title": titleList[10],
            "link": linkList[10],
            "genre": songList[10].genre,
            "album-cover": albumList[10],   
            "songs-question": "What song is this?",
            "songs-opt1": "Freedom! '90",
            "songs-opt2": "Snowman",
            "songs-opt3": "La Da Dee",
            "songs-opt4": "Maps",
            "songs-answer": "Freedom! '90",
            "lyrics-question": "I think there's _________ know",
            "lyrics-opt1": "something that you would",
            "lyrics-opt2" : "something you should",
            "lyrics-opt3": "something that you",
            "lyrics-opt4": "something you could",
            "lyrics-answer": "something you should",
            "songs-easy-hint": "F_____",
            "lyrics-easy-hint": "something you _____",
            "medium-hint": getArtists(10),
            "hard-hint": "freedom.jpg"
        },
        {
            "song-title": titleList[11],
            "link": linkList[11],
            "genre": songList[11].genre,
            "album-cover": albumList[11],   
            "songs-question": "What song is this?",
            "songs-opt1": "Snowman",
            "songs-opt2": "La Da Dee",
            "songs-opt3": "Happier Than Ever",
            "songs-opt4": "Maps",
            "songs-answer": "La Da Dee",
            "lyrics-question": "_________ is so beautiful",
            "lyrics-opt1": "I think the day",
            "lyrics-opt2" : "I pretend the night",
            "lyrics-opt3": "I'll guess the night",
            "lyrics-opt4": "I'll pretend the night",
            "lyrics-answer": "I'll pretend the night",
            "songs-easy-hint": "L_____",
            "lyrics-easy-hint": "_____ pretend the night",
            "medium-hint": getArtists(11),
            "hard-hint": "la-da-dee.jpg"
        },
        {
            "song-title": titleList[12],
            "link": linkList[12],
            "genre": songList[12].genre,
            "album-cover": albumList[12],   
            "songs-question": "What song is this?",
            "songs-opt1": "Snowman",
            "songs-opt2": "Shivers",
            "songs-opt3": "Love Myself",
            "songs-opt4": "Happier Than Ever",
            "songs-answer": "Snowman",
            "lyrics-question": "Yes, let's hit the _________",
            "lyrics-opt1": "South Pole and play happily",
            "lyrics-opt2" : "North Pole and stay happily",
            "lyrics-opt3": "South Pole and live",
            "lyrics-opt4": "North Pole and live happily",
            "lyrics-answer": "North Pole and live happily",
            "songs-easy-hint": "S_____",
            "lyrics-easy-hint": "North Pole _____",
            "medium-hint": getArtists(12),
            "hard-hint": "snowman.jpg"
        },
        {
            "song-title": titleList[13],
            "link": linkList[13],
            "genre": songList[13].genre,
            "album-cover": albumList[13],   
            "songs-question": "What song is this?",
            "songs-opt1": "Shivers",
            "songs-opt2": "STAY (with Justin Bieber)",
            "songs-opt3": "Unstoppable",
            "songs-opt4": "Maps",
            "songs-answer": "STAY (with Justin Bieber)",
            "lyrics-question": "Know that I can't _________",
            "lyrics-opt1": "find someone else as good as you",
            "lyrics-opt2" : "find nobody else as good as you",
            "lyrics-opt3": "find someone as nice as you",
            "lyrics-opt4": "find nobody as good as you",
            "lyrics-answer": "find nobody else as good as you",
            "songs-easy-hint": "S_____",
            "lyrics-easy-hint": "find _____ else as good as you",
            "medium-hint": getArtists(13),
            "hard-hint": "stay.jpg"
        },
        {
            "song-title": titleList[14],
            "link": linkList[14],
            "genre": songList[14].genre,
            "album-cover": albumList[14],   
            "songs-question": "What song is this?",
            "songs-opt1": "Cheap Thrills",
            "songs-opt2": "Love Myself",
            "songs-opt3": "Snowman" ,
            "songs-opt4": "Happier Than Ever",
            "songs-answer": "Happier Than Ever",
            "lyrics-question": "So don't _________ I don't have",
            "lyrics-opt1": "spend the time that",
            "lyrics-opt2" : "spend the time that",
            "lyrics-opt3": "waste the effort that",
            "lyrics-opt4": "waste the time",
            "lyrics-answer": "waste the time",
            "songs-easy-hint": "___T__",
            "lyrics-easy-hint": "waste the _____",
            "medium-hint": getArtists(14),
            "hard-hint": "happier-than-ever.jpg"
        },
        {
            "song-title": titleList[15],
            "link": linkList[15],
            "genre": songList[15].genre,
            "album-cover": albumList[15],   
            "songs-question": "What song is this?",
            "songs-opt1": "Maps",
            "songs-opt2": "La Da Dee",
            "songs-opt3": "Freedom! '90",
            "songs-opt4": "Love Myself",
            "songs-answer": "Maps",
            "lyrics-question": "_________ So I'm following the map that leads to you",
            "lyrics-opt1": "leads to me",
            "lyrics-opt2" : "right to me",
            "lyrics-opt3": "back to him",
            "lyrics-opt4": "back to me",
            "lyrics-answer": "back to me",
            "songs-easy-hint": "_a____",
            "lyrics-easy-hint": "back to _____",
            "medium-hint": getArtists(15),
            "hard-hint": "maps.jpg"
        },
        {
            "song-title": titleList[16],
            "link": linkList[16],
            "genre": songList[16].genre,
            "album-cover": albumList[16],   
            "songs-question": "What song is this?",
            "songs-opt1": "Shivers",
            "songs-opt2": "Bad Habits - MEDUZA Remix",
            "songs-opt3": "Snowman" ,
            "songs-opt4": "Happier Than Ever",
            "songs-answer": "Shivers",
            "lyrics-question": "Oh baby, you wanna dance _________",
            "lyrics-opt1": "until the sunlight cracks",
            "lyrics-opt2" : "'til the sunlight cracks",
            "lyrics-opt3": "till the Sunday night cracks",
            "lyrics-opt4": "till the night cracks",
            "lyrics-answer": "'til the sunlight cracks",
            "songs-easy-hint": "S_____",
            "lyrics-easy-hint": "sunlight",
            "medium-hint": getArtists(16),
            "hard-hint": "shivers.jpg"
        },
        {
            "song-title": titleList[17],
            "link": linkList[17],
            "genre": songList[17].genre,
            "album-cover": albumList[17],   
            "songs-question": "What song is this?",
            "songs-opt1": "Unstoppable",
            "songs-opt2": "Shivers",
            "songs-opt3": "Love Myself" ,
            "songs-opt4": "Alone",
            "songs-answer": "Love Myself",
            "lyrics-question": "_________, no, I don't need anybody else",
            "lyrics-opt1": "I love myself",
            "lyrics-opt2" : "Love myself",
            "lyrics-opt3": "Gonna love myself",
            "lyrics-opt4": "Gonna like myself",
            "lyrics-answer": "Gonna love myself",
            "songs-easy-hint": "L_____",
            "lyrics-easy-hint": "Gonna _____ myself",
            "medium-hint": getArtists(17),
            "hard-hint": "love-myself.jpg"
        },
        {
            "song-title": titleList[18],
            "link": linkList[18],
            "genre": songList[18].genre,
            "album-cover": albumList[18],   
            "songs-question": "What song is this?",
            "songs-opt1": "Cheap Thrills",
            "songs-opt2": "La Da Dee",
            "songs-opt3": "Unstoppable",
            "songs-opt4": "Maps",
            "songs-answer": "Unstoppable",
            "lyrics-question": "I put _________ how strong I am",
            "lyrics-opt1": "my armor on to show you",
            "lyrics-opt2" : "my arm around to show you",
            "lyrics-opt3": "my arm around, I'll show you",
            "lyrics-opt4": "my arm around, show you",
            "lyrics-answer": "my arm around, I'll show you",
            "songs-easy-hint": "_____e",
            "lyrics-easy-hint": "my arm around, _____",
            "medium-hint": getArtists(18),
            "hard-hint": "unstoppable.jpg"
        },
        {
            "song-title": titleList[19],
            "link": linkList[19],
            "genre": songList[19].genre,
            "album-cover": albumList[19],   
            "songs-question": "What song is this?",
            "songs-opt1": "Cheap Thrills",
            "songs-opt2": "Unstoppable",
            "songs-opt3": "STAY (with Justin Bieber)",
            "songs-opt4": "Happier Than Ever",
            "songs-answer": "Cheap Thrills",
            "lyrics-question": "I don't need _________",
            "lyrics-opt1": "money",
            "lyrics-opt2" : "any money",
            "lyrics-opt3": "no money",
            "lyrics-opt4": "no honey",
            "lyrics-answer": "no money",
            "songs-easy-hint": "C_____",
            "lyrics-easy-hint": "no _____",
            "medium-hint": getArtists(19),
            "hard-hint": "cheap-thrills.jpg"
        },
        {
            "song-title": titleList[20],
            "link": linkList[20],
            "genre": songList[20].genre,
            "album-cover": albumList[20],   
            "songs-question": "What song is this?",
            "songs-opt1": "Venom - Music From The Motion Picture",
            "songs-opt2": "RAPSTAR",
            "songs-opt3": "Ultimate",
            "songs-opt4": "Face Off",
            "songs-answer": "Venom - Music From The Motion Picture",
            "lyrics-question": "Ever gonna slow up and I'm _________",
            "lyrics-opt1": "Going to slow down",
            "lyrics-opt2" : "Ready to stop any moment",
            "lyrics-opt3": "Ready to snap any moment",
            "lyrics-opt4": "Ready to snap anytime",
            "lyrics-answer": "Ready to snap any moment",
            "songs-easy-hint": "_____e",
            "lyrics-easy-hint": "Ready to snap _____",
            "medium-hint": getArtists(20),
            "hard-hint": "venom.jpg"
        },
        {
            "song-title": titleList[21],
            "link": linkList[21],
            "genre": songList[21].genre,
            "album-cover": albumList[21],   
            "songs-question": "What song is this?",
            "songs-opt1": "Ultimate",
            "songs-opt2": "Face Off",
            "songs-opt3": "Me Vs Me",
            "songs-opt4": "Spiral",
            "songs-answer": "Face Off",
            "lyrics-question": "I am the hustle, the muscle, I play for _________",
            "lyrics-opt1": "you",
            "lyrics-opt2" : "the people",
            "lyrics-opt3": "the audience",
            "lyrics-opt4": "adults",
            "lyrics-answer": "the audience",
            "songs-easy-hint": "F_____",
            "lyrics-easy-hint": "Represents a crowd that watches a show",
            "medium-hint": getArtists(21),
            "hard-hint": "face-off.jpg"
        },
        {
            "song-title": titleList[22],
            "link": linkList[22],
            "genre": songList[22].genre,
            "album-cover": albumList[22],   
            "songs-question": "What song is this?",
            "songs-opt1": "Ultimate",
            "songs-opt2": "INDUSTRY BABY (feat. Jack Harlow)",
            "songs-opt3": "Spiral" ,
            "songs-opt4": "Godzilla (feat. Juice WRLD)",
            "songs-answer": "Ultimate",
            "lyrics-question": "Dropping melodic, enter the _________",
            "lyrics-opt1": "earth",
            "lyrics-opt2" : "universe",
            "lyrics-opt3": "cosmic",
            "lyrics-opt4": "crater",
            "lyrics-answer": "cosmic",
            "songs-easy-hint": "_____)",
            "lyrics-easy-hint": "c_____",
            "medium-hint": getArtists(22),
            "hard-hint": "ultimate.jpg"
        },
        {
            "song-title": titleList[23],
            "link": linkList[23],
            "genre": songList[23].genre,
            "album-cover": albumList[23],   
            "songs-question": "What song is this?",
            "songs-opt1": "Venom - Music From The Motion Picture",
            "songs-opt2": "RAPSTAR",
            "songs-opt3": "INDUSTRY BABY (feat. Jack Harlow)" ,
            "songs-opt4": "Godzilla (feat. Juice WRLD)",
            "songs-answer": "INDUSTRY BABY (feat. Jack Harlow)",
            "lyrics-question": "Get your soldiers, tell 'em that the _________ is over",
            "lyrics-opt1": "brake",
            "lyrics-opt2" : "break",
            "lyrics-opt3": "battle",
            "lyrics-opt4": "bath",
            "lyrics-answer": "break",
            "songs-easy-hint": "_____)",
            "lyrics-easy-hint": "Represents rest time",
            "medium-hint": getArtists(23),
            "hard-hint": "industry-baby.jpg"
        },
        {
            "song-title": titleList[24],
            "link": linkList[24],
            "genre": songList[24].genre,
            "album-cover": albumList[24],   
            "songs-question": "What song is this?",
            "songs-opt1": "RAPSTAR",
            "songs-opt2": "Me Vs Me",
            "songs-opt3": "Face Off" ,
            "songs-opt4": "XO Tour Llif3",
            "songs-answer": "RAPSTAR",
            "lyrics-question": "White tees turned _________",
            "lyrics-opt1": "dirty shirts",
            "lyrics-opt2" : "dirty T-shirts",
            "lyrics-opt3": "burgundy T-shirts",
            "lyrics-opt4": "wet tees",
            "lyrics-answer": "burgundy T-shirts",
            "songs-easy-hint": "R_____",
            "lyrics-easy-hint": "_____ T-shirts",
            "medium-hint": getArtists(24),
            "hard-hint": "rapstar.jpg"
        },
        {
            "song-title": titleList[25],
            "link": linkList[25],
            "genre": songList[25].genre,
            "album-cover": albumList[25],   
            "songs-question": "What song is this?",
            "songs-opt1": "Rap God",
            "songs-opt2": "XO Tour Llif3",
            "songs-opt3": "Ultimate" ,
            "songs-opt4": "Spiral",
            "songs-answer": "XO Tour Llif3",
            "lyrics-question": "On the real, _________",
            "lyrics-opt1": "I should not lied",
            "lyrics-opt2" : "I should've not lied",
            "lyrics-opt3": "you should never lie",
            "lyrics-opt4": "you should've never lied",
            "lyrics-answer": "you should've never lied",
            "songs-easy-hint": "X_____",
            "lyrics-easy-hint": "_____ should've __________",
            "medium-hint": getArtists(25),
            "hard-hint": "xo-tour-llif3.jpg"
        },
        {
            "song-title": titleList[26],
            "link": linkList[26],
            "genre": songList[26].genre,
            "album-cover": albumList[26],   
            "songs-question": "What song is this?",
            "songs-opt1": "Spiral",
            "songs-opt2": "Godzilla (feat. Juice WRLD)",
            "songs-opt3": "Ultimate" ,
            "songs-opt4": "Face Off",
            "songs-answer": "Spiral",
            "lyrics-question": "_________ feelin' like Christmas Eve",
            "lyrics-opt1": "Stones got me",
            "lyrics-opt2" : "Stones had my ears ",
            "lyrics-opt3": "Stones made me",
            "lyrics-opt4": "Stones got my ears ",
            "lyrics-answer": "Stones got my ears",
            "songs-easy-hint": "S_____",
            "lyrics-easy-hint": "_________ my ears",
            "medium-hint": getArtists(26),
            "hard-hint": "spiral.jpg"
        },
        {
            "song-title": titleList[27],
            "link": linkList[27],
            "genre": songList[27].genre,
            "album-cover": albumList[27],   
            "songs-question": "What song is this?",
            "songs-opt1": "Me Vs Me",
            "songs-opt2": "INDUSTRY BABY (feat. Jack Harlow)",
            "songs-opt3": "Spiral" ,
            "songs-opt4": "RAPSTAR",
            "songs-answer": "Me Vs Me",
            "lyrics-question": "Check the _________, I've been hot all summer",
            "lyrics-opt1": "humidifier",
            "lyrics-opt2" : "air-conditioner",
            "lyrics-opt3": "thermostat",
            "lyrics-opt4": "fan",
            "lyrics-answer": "thermostat",
            "songs-easy-hint": "M_____",
            "lyrics-easy-hint": "A device that controls the temperature",
            "medium-hint": getArtists(27),
            "hard-hint": "me-vs-me.jpg"
        },
        {
            "song-title": titleList[28],
            "link": linkList[28],
            "genre": songList[28].genre,
            "album-cover": albumList[28],   
            "songs-question": "What song is this?",
            "songs-opt1": "Ultimate",
            "songs-opt2": "INDUSTRY BABY (feat. Jack Harlow)",
            "songs-opt3": "Godzilla (feat. Juice WRLD)" ,
            "songs-opt4": "XO Tour Llif3",
            "songs-answer": "Godzilla (feat. Juice WRLD)",
            "lyrics-question": "Cause I'm about to _________",
            "lyrics-opt1": "start my vacation plans",
            "lyrics-opt2" : "start planning for vacation",
            "lyrics-opt3": "plan trips for vacation",
            "lyrics-opt4": "set trip, vacation plans",
            "lyrics-answer": "set trip, vacation plans",
            "songs-easy-hint": "G_____",
            "lyrics-easy-hint": "_________ vacation plans",
            "medium-hint": getArtists(28),
            "hard-hint": "godzilla.jpg"
        },
        {
            "song-title": titleList[29],
            "link": linkList[29],
            "genre": songList[29].genre,
            "album-cover": albumList[29],   
            "songs-question": "What song is this?",
            "songs-opt1": "Face Off",
            "songs-opt2": "Ultimate",
            "songs-opt3": "Rap God" ,
            "songs-opt4": "INDUSTRY BABY (feat. Jack Harlow)",
            "songs-answer": "Rap God",
            "lyrics-question": "Tried to say I'll _________",
            "lyrics-opt1": "take six kids to California",
            "lyrics-opt2" : "take seven kids to Columbia",
            "lyrics-opt3": "take six kids from Capital",
            "lyrics-opt4": "take seven kids from Columbine",
            "lyrics-answer": "take seven kids from Columbine",
            "songs-easy-hint": "R_____",
            "lyrics-easy-hint": "seven kids",
            "medium-hint": getArtists(29),
            "hard-hint": "rap-god.jpg"
        }
    ];
    
    // refresh dataList to update it
    function refreshdataList(dataList, titleList, linkList, albumList, artistsList){
        for (let i = 0; i < dataList.length; i++) {
            dataList[i]['song-title'] =  titleList[i];
            dataList[i].link = linkList[i];
            dataList[i]['album-cover'] = albumList[i];
            dataList[i]['medium-hint'] = artistsList[i];
        }
    }

    // get data of songs using Spotify API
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
                var artists = "";

                titleList.push(response.tracks[i].name);
                linkList.push(response.tracks[i].preview_url);
                albumList.push(response.tracks[i].album.images[1].url);

                for(let j = 0; j < response.tracks[i].artists.length; j++){
                    if(j > 0){
                        artists = artists.concat(', ');
                    }
                    artists = artists.concat(response.tracks[i].artists[j].name);
                }
                artistsList.push(artists);
                refreshdataList(dataList, titleList, linkList, albumList, artistsList);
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

    // add questions to restDB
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

    // get data of questions from restDB
    function getQuestions(gameChoice, difficultyChoice, genreChoice, dataList, popList, hrList, edList, questionList){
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
            hrList = [];
            edList = [];

            // sort data according to genre
            for (let i = 0; i < songList.length; i++) {
                if(response[i].genre == "Pop"){
                    popList.push(response[i]);
                }else if(response[i].genre == "Hip Hop/Rap"){
                    hrList.push(response[i]);
                }else if(response[i].genre == "Electronic/Dance"){
                    edList.push(response[i]);
                }

                if(i == songList.length - 1){
                    chooseQuestions(genreChoice, dataList, questionList, popList, hrList, edList); // genereate questions to be used
                }
            }
            var answerList = []; // contains answer for questions
            for (let i = 0; i < questionList.length; i++) {
                if(gameChoice == "Guess Song"){ // for guess song
                    answerList.push(questionList[i]['songs-answer']);
                    var q = i + 1; // for question and option number
                    $("#q" + q + "-music").attr("src", questionList[i].link); // music
                    $("#q" + q + "-question").text(questionList[i]['songs-question']); // question

                    for (let j = 0; j < 4; j++) { // options
                        var id = "";
                        var o = j + 1;
                        id = id.concat("#", "q", q ,"-opt", o); 
                        var option = "";
                        option = option.concat("songs-opt", o);
                        $(id).html(questionList[i][option]);
                    }
                }else{ // for fill in the lyrics
                    answerList.push(questionList[i]['lyrics-answer']);
                    var q = i + 1;
                    $("#q" + q + "-music").attr("src", questionList[i].link); // music
                    $("#q" + q + "-question").text(questionList[i]['lyrics-question']); // question

                    for (let j = 0; j < 4; j++) { //options
                        var id = "";
                        var o = j + 1;
                        id = id.concat("#", "q", q ,"-opt", o); 
                        var option = "";
                        option = option.concat("lyrics-opt", o);
                        $(id).html(questionList[i][option]);
                    }
                }
                var hintImgId = "hint-img";
                hintImgId = hintImgId.concat(q);

                var hintContentId = "content"
                hintContentId = hintContentId.concat(q);

                if(difficultyChoice == "Easy" || difficultyChoice == "Medium"){
                    $(".hint-content div img#" + hintImgId).attr("src", questionList[i]['album-cover']); // add album cover
 
                    if(difficultyChoice == "Easy"){
                        var easyHint = "Hint: "
                        if(gameChoice == "Guess Song"){
                            easyHint = easyHint.concat(questionList[i]['songs-easy-hint']); // easy hint for guess song
                        }else{
                            easyHint = easyHint.concat(questionList[i]['lyrics-easy-hint']); // easy hint for fill in the lyrics
                        }
                        
                        $(".hint-content div p#" + hintContentId).html(easyHint); // add easy hint
                    }
                    else{
                        var mediumHint = "Artist(s): ";
                        mediumHint = mediumHint.concat(questionList[i]['medium-hint']);
                        $(".hint-content div p#" + hintContentId).html(mediumHint); // add medium hint
                    }
                }else{
                    var source = "";
                    source = source.concat("main-website/assets/game/photos/hints-for-hard-mode")
                    if(genreChoice == "Electronic/Dance"){
                        source = source.concat("/electronic-dance/", questionList[i]["hard-hint"]);
                    }else if(genreChoice == "Hip Hop/Rap"){
                        source = source.concat("/hiphop-rap/", questionList[i]["hard-hint"])
                    }else{
                        source = source.concat("/pop/", questionList[i]["hard-hint"])
                    }

                    $(".hint-content div img#" + hintImgId).attr("src", source); // add hard hint
                }
                // countdown timer depending on difficulty choice
                if(difficultyChoice == "Easy"){
                    countdown(180, gameChoice, questionList);
                }else if(difficultyChoice == "Medium"){
                    countdown(120,  gameChoice, questionList);
                }else{
                    countdown(60,  gameChoice, questionList);
                }  
                
                
                
            }
            $('#bg').hide();
            $('#website').show(); 
        });
        
    }

    // choose questions to be use depending on genre
    function chooseQuestions(genre, dataList, questionList, popList, hrList, edList){

        // to clone list and prevent original list from being modified when clone list is modified
        let popListClone = JSON.parse(JSON.stringify(popList)); 
        let hrListClone = JSON.parse(JSON.stringify(hrList));
        let edListClone = JSON.parse(JSON.stringify(edList));

        while(questionList.length != 3) {
            var random = Math.floor(Math.random() * dataList.length);

            if(genre == "Pop"){
                random = Math.floor(Math.random() * popListClone.length);
                questionList.push(popListClone[random]);
                popListClone.splice(random, 1);
            }else if(genre == "Hip Hop/Rap"){
                random = Math.floor(Math.random() * hrListClone.length);
                questionList.push(hrListClone[random]);
                hrListClone.splice(random, 1);
            }else if(genre == "Electronic/Dance"){
                random = Math.floor(Math.random() * edListClone.length);
                questionList.push(edListClone[random]);
                edListClone.splice(random, 1);
            }
        };
    }

    // calculate score
    function calculateScore(gameChoice, questionList){
        let totalScore = 0;
        let correctOption = "";
        var selectedOptionsList = refreshSelectedOptionsList();
        for(let i = 0; i < 3; i++){
            var opt = "";
            if(gameChoice == "Guess Song"){
                opt = opt.concat("songs-", selectedOptionsList[i].slice(-4))
            }else{
                opt = opt.concat("lyrics-", selectedOptionsList[i].slice(-4))
            }
            var option = questionList[i][opt];

            if(gameChoice == "Guess Song"){
                correctOption = questionList[i]['songs-answer'];
            }else{
                correctOption = questionList[i]['lyrics-answer'];
            }
            if(option == correctOption){
                totalScore += 1;
            }
        }
        localStorage.setItem("score", totalScore); // add score to local storage to display on results.html
    }
    
    // countdown timer
    function countdown(seconds, gameChoice, questionList){
        var mins = Math.floor(seconds/60);
        var s = seconds - (mins * 60); 
        var timer = "";
        if(s.toString().length == 1){
            timer = timer.concat("0",mins, " : 0", s);
        }
        else{
            timer = timer.concat("0",mins, ":", s);
        }

        $("#countdown span#time").text(timer);
        
        if(s == 0){
            s = 59;
        }
        // automaticaly redirect player to results.html and calculate score when time is up
        if(seconds == 0){
            calculateScore(gameChoice, questionList);  
            setTimeout(function(){
                window.location.href = "results.html";
            },500)
        }

        if(seconds > 0){
            seconds -= 1;
            setTimeout(function(){
                countdown(seconds, gameChoice, questionList);
            },1000)
        }
    }




    // Player's option
    let q1SelectedOption = "";
    let q2SelectedOption = "";
    let q3SelectedOption = "";  
    var selectedOptionsList = ["", "", ""];

    $('.options.q1').on('click', function() {
        $(".options.q1").css("background-color", "white");
        $(".options.q1").css("box-shadow", "2px 2px #f8f8f8");
        $("#" + this.id).css("background-color", "#b8f0c5");
        $("#" + this.id).css("box-shadow", "2px 2px #b8f0c5");
        q1SelectedOption = this.id;
        selectedOptionsList[0] = this.id;
    });
    $('.options.q2').on('click', function() {
        $(".options.q2").css("background-color", "white");
        $(".options.q2").css("box-shadow", "2px 2px #f8f8f8");
        $("#" + this.id).css("background-color", "#b8f0c5");
        $("#" + this.id).css("box-shadow", "2px 2px #b8f0c5");
        q2SelectedOption = this.id;
        selectedOptionsList[1] = this.id;
    });
    $('.options.q3').on('click', function() {
        $(".options.q3").css("background-color", "white");
        $(".options.q3").css("box-shadow", "2px 2px #f8f8f8");
        $("#" + this.id).css("background-color", "#b8f0c5");
        $("#" + this.id).css("box-shadow", "2px 2px #b8f0c5");
        q3SelectedOption = this.id;
        selectedOptionsList[2] = this.id;
    });

    function refreshSelectedOptionsList(){
        return selectedOptionsList;
    }

    // hint button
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

    // hint content
    $(".hint-content").on('click', function() {
        var id = this.id.slice(0,3);
        var questionId = this.id.slice(0,2);
        $("#" + this.id).hide();
        $("#" + questionId).show();
    });

    // audio (to ensure only one audio is played at a time, other audios are paused when another audio is playing)
    $('audio').on('play', function(){
        const selectedId = this.id; 

        for(let i = 0; i < $('audio').length; i++){
            let music = $('audio')[i];
            let id = $(music).attr("id");

            if(id != selectedId){
                $('#' + id).trigger("pause");
            }
        }
    });
    
    // audio paused when navigating to other questions
    $('.question-button-container *').on("click", function(){
        $('audio').trigger("pause");
    });
    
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
    }else if(genreChoice == "hr"){
        genreChoice = "Hip Hop/Rap"
    }
    else{
        genreChoice = genreChoice.charAt(0).toUpperCase() + genreChoice.slice(1);
    }

    difficultyChoice = difficultyChoice.charAt(0).toUpperCase() + difficultyChoice.slice(1);

    $("#game-choice-name").text(gameChoice);
    $("#difficulty-choice-name").text(difficultyChoice);
    $("#genre-choice-name").text(genreChoice);
    
    /*Calculate Score*/
    $("#game-submit-btn").on("click", function(e){
        e.preventDefault()
        
        calculateScore(gameChoice, questionList);

        setTimeout(function(){
            window.location.href = "results.html";
        },500)
        
    });

    //getLink('all', 0, songList);
    $('#website').hide();
    $(".hint-content").hide();
    getQuestions(gameChoice, difficultyChoice, genreChoice, dataList, popList, hrList, edList, questionList);

});