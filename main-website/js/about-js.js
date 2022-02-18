// restDB top10charts x-apikey: "620ecac234fd621565858766"



// id of top 10 artists 
let topArtistsIdList = ['4q3ewBCX7sLwd24euuV69X', '06HL4z0CvFAxyc27GXpf02', '3Nrfpe0tUJi4K4DXYWgMUX', '3TVXtAsR1Inumwj472S9r4', '1uNFoZAHBGtllmzznpCI3s',
'1Xyo4u8uXC1ZmMpatF05PJ', '1vyhD5VmyZ7KMfW5gqLgo5', '66CXWjxzNUsdJxJ2JdwvnR', '1McMsnEElThX1knmY4oliG', '4MCBfE4596Uoi2O4DtmEMz']

let artistsUrl = "https://spotify23.p.rapidapi.com/artists/?ids="
for(let i = 0; i < topArtistsIdList.length; i++){
    if(i != 0){
        artistsUrl = artistsUrl.concat("%2C", topArtistsIdList[i]);
    }else{
        artistsUrl = artistsUrl.concat(topArtistsIdList[i]);
    }
}

// store link to images of artists
let artistsImgLinkList = [];
let artistsNameList = []

// position of artist/album/song in top 10 chart, image of artist/album/song, name of artist/album/song, type(artists/album/song)
let topArtists = [
{
    "position": "1",
    "image": artistsImgLinkList[0],
    "artists-name": artistsNameList[0],
    "album-name": "",
    "song-name": "",
    "type": "artists",
    "song-link": ""
},
{
    "position": "2",
    "image": artistsImgLinkList[1],
    "artists-name": artistsNameList[1],
    "album-name": "",
    "song-name": "",
    "type": "artists",
    "song-link": ""
},
{
    "position": "3",
    "image": artistsImgLinkList[2],
    "artists-name": artistsNameList[2],
    "album-name": "",
    "song-name": "",
    "type": "artists",
    "song-link": ""
},
{
    "position": "4",
    "image": artistsImgLinkList[3],
    "artists-name": artistsNameList[3],
    "album-name": "",
    "song-name": "",
    "type": "artists",
    "song-link": ""
},
{
    "position": "5",
    "image": artistsImgLinkList[4],
    "artists-name": artistsNameList[4],
    "album-name": "",
    "song-name": "",
    "type": "artists",
    "song-link": ""
},
{
    "position": "6",
    "image": artistsImgLinkList[5],
    "artists-name": artistsNameList[5],
    "album-name": "",
    "song-name": "",
    "type": "artists",
    "song-link": ""
},
{
    "position": "7",
    "image": artistsImgLinkList[6],
    "artists-name": artistsNameList[6],
    "album-name": "",
    "song-name": "",
    "type": "artists",
    "song-link": ""
},
{
    "position": "8",
    "image": artistsImgLinkList[7],
    "artists-name": artistsNameList[7],
    "album-name": "",
    "song-name": "",
    "type": "artists",
    "song-link": ""
},
{
    "position": "9",
    "image": artistsImgLinkList[8],
    "artists-name": artistsNameList[8],
    "album-name": "",
    "song-name": "",
    "type": "artists",
    "song-link": ""
},
{
    "position": "10",
    "image": artistsImgLinkList[9],
    "artists-name": artistsNameList[9],
    "album-name": "",
    "song-name": "",
    "type": "artists",
    "song-link": ""
}
];

function refreshTopArtists(topArtists, artistsImgLinkList, artistsNameList){
    for (let i = 0; i < topArtists.length; i++) {
        topArtists[i]['image'] =  artistsImgLinkList[i];
        topArtists[i]['artists-name'] =  artistsNameList[i];
    }
};

// to get name, images of artist
function getArtistsData(artistsUrl){
    const settings = {
        "async": true,
        "crossDomain": true,
        "url": artistsUrl,
        "method": "GET",
        "headers": {
            "x-rapidapi-host": "spotify23.p.rapidapi.com",
            "x-rapidapi-key": "c2d87869c9msha21d11c122cd6d0p109516jsn2e86939e37a8"
        }
    };

    $.ajax(settings).done(function (response) {
        console.log(response);
        for(let i = 0; i < response.artists.length; i++){
            artistsImgLinkList.push(response.artists[i].images[1].url);
            artistsNameList.push(response.artists[i].name);
        }
        refreshTopArtists(topArtists, artistsImgLinkList, artistsNameList);
        addData(topArtists);
    });
};

// id of top 10 albums
let topAlbumsIdList = ['6s84u2TUpR3wdUv4NgKA2j', '7fJJK56U9fHixgO0HQkhtI', '5dGWwsZ9iB2Xc3UKR0gif2', '32iAEBstCjauDhyKpGjTuq', '1nAQbHeOWTfQzbOoFrvndW',
'6pOiDiuDQqrmo5DbG0ZubR', '4yP0hdKOZPNshxUOjY0cZj', '2d9BCZeAAhiZWPpbX9aPCW', '7e7t0MCrNDcJZsPwUKjmOc', '3euz4vS7ezKGnNSwgyvKcd']

let albumUrl = "https://spotify23.p.rapidapi.com/albums/?ids="
for(let i = 0; i < topAlbumsIdList.length; i++){
    if(i != 0){
        albumUrl = albumUrl.concat("%2C", topAlbumsIdList[i]);
    }else{
        albumUrl =  albumUrl.concat(topAlbumsIdList[i]);
    }
};

// store link to images of albums, store artists of albums, store name of albums
let albumImgLinkList = [];
let albumArtistsList = [];
let albumNameList = [];

// position of artist/album/song in top 10 chart, image of artist/album/song, name of artist/album/song, type(artists/album/song)
let topAlbums = [
{
    "position": "1",
    "image": albumImgLinkList[0],
    "artists-name": albumArtistsList[0],
    "album-name": albumNameList[0],
    "song-name": "",
    "type": "album",
    "song-link": ""
},
{
    "position": "2",
    "image": albumImgLinkList[1],
    "artists-name": albumArtistsList[1],
    "album-name": albumNameList[1],
    "song-name": "",
    "type": "album",
    "song-link": ""
},
{
    "position": "3",
    "image": albumImgLinkList[2],
    "artists-name": albumArtistsList[2],
    "album-name": albumNameList[2],
    "song-name": "",
    "type": "album",
    "song-link": ""
},
{
    "position": "4",
    "image": albumImgLinkList[3],
    "artists-name": albumArtistsList[3],
    "album-name": albumNameList[3],
    "song-name": "",
    "type": "album",
    "song-link": ""
},
{
    "position": "5",
    "image": albumImgLinkList[4],
    "artists-name": albumArtistsList[4],
    "album-name": albumNameList[4],
    "song-name": "",
    "type": "album",
    "song-link": ""
},
{
    "position": "6",
    "image": albumImgLinkList[5],
    "artists-name": albumArtistsList[5],
    "album-name": albumNameList[5],
    "song-name": "",
    "type": "album",
    "song-link": ""
},
{
    "position": "7",
    "image": albumImgLinkList[6],
    "artists-name": albumArtistsList[6],
    "album-name": albumNameList[6],
    "song-name": "",
    "type": "album",
    "song-link": ""
},
{
    "position": "8",
    "image": albumImgLinkList[7],
    "artists-name": albumArtistsList[7],
    "album-name": albumNameList[7],
    "song-name": "",
    "type": "album",
    "song-link": ""
},
{
    "position": "9",
    "image": albumImgLinkList[8],
    "artists-name": albumArtistsList[8],
    "album-name": albumNameList[8],
    "song-name": "",
    "type": "album",
    "song-link": ""
},
{
    "position": "10",
    "image": albumImgLinkList[9],
    "artists-name": albumArtistsList[9],
    "album-name": albumNameList[9],
    "song-name": "",
    "type": "album",
    "song-link": ""
}
];

// refresh topAlbums
function refreshTopAlbums(topAlbums, albumImgLinkList, albumArtistsList, albumNameList){
    for (let i = 0; i < topAlbums.length; i++){
        topAlbums[i]['image'] =  albumImgLinkList[i];
        topAlbums[i]['artists-name'] =  albumArtistsList[i];
        topAlbums[i]["album-name"] = albumNameList[i];
    }
    
};

// to get images, artists and name of album
function getAlbumData(albumUrl){
    const settings = {
        "async": true,
        "crossDomain": true,
        "url": albumUrl,
        "method": "GET",
        "headers": {
            "x-rapidapi-host": "spotify23.p.rapidapi.com",
            "x-rapidapi-key": "c2d87869c9msha21d11c122cd6d0p109516jsn2e86939e37a8"
        }
    };

    $.ajax(settings).done(function (response) {
        console.log(response);
        for(let i = 0; i < response.albums.length; i++){
            albumImgLinkList.push(response.albums[i].images[1].url);
            let albumArtists = "";

            for(let j = 0; j < response.albums[i].artists.length; j++){
                if(j == 0){
                    albumArtists = albumArtists.concat(response.albums[i].artists[j].name);
                }else{
                    albumArtists = albumArtists.concat(", ",response.albums[i].artists[j].name);
                }
            }
            albumArtistsList.push(albumArtists);
            albumNameList.push(response.albums[i].name);
        }
        refreshTopAlbums(topAlbums, albumImgLinkList, albumArtistsList, albumNameList);
        addData(topAlbums);
    });
};

// add data regarding top 10 artists, top 10 albums, and top 10 songs in 2021 to restDB
function addData(data){
    var jsondata = data;
    var settings = {
        "async": true,
        "crossDomain": true,
        "url": "https://top10charts-8519.restdb.io/rest/top10charts-storage",
        "method": "POST",
        "headers": {
            "content-type": "application/json",
            "x-apikey": "620ecac234fd621565858766",
            "cache-control": "no-cache"
        },
        "processData": false,
        "data": JSON.stringify(jsondata)
    }
    
    $.ajax(settings).done(function (response) {
        console.log(response);
    });
}


// store ids of top 10 songs of 2021
let topSongsIdList = ["5wANPM4fQCJwkGd4rN57mH", "1SC5rEoYDGUK4NfG82494W", "5HCyWlXZPP0y6Gqq8TgA20", "4ZtFanR9U6ndgddUvNcjcG", "5nujrmhLynf4yMoMtj8AQF", 
                      "4iJyoBOLtHqaGxP12qzhQI", "748mdHapucXQri7IAO8yFK", "6qYkmqFsXbj8CQjAdbYz07", "02MWAaffLxlfxAUY7c5dvx", "3Wrjm47oTz2sjIgck11l5e"]


// store link to images of album cover the song belongs to, store name of songs, store links to open the particular song in Spotify
let songImgLinkList = [];
let songNameList = [];
let songLinkList = [];

// position of artist/album/song in top 10 chart, image of artist/album/song, name of artist/album/song, type(artists/album/song)
// Top 10 songs in 2021
let topSongs = [
    {
        "position": "1",
        "image": songImgLinkList[0],
        "artists-name": "",
        "album-name": "",
        "song-name": songNameList[0],
        "type": "song",
        "song-link": songLinkList[0]
    },
    {
        "position": "2",
        "image": songImgLinkList[1],
        "artists-name": "",
        "album-name": "",
        "song-name": songNameList[1],
        "type": "song",
        "song-link": songLinkList[1]
    },
    {
        "position": "3",
        "image": songImgLinkList[2],
        "artists-name": "",
        "album-name": "",
        "song-name": songNameList[2],
        "type": "song",
        "song-link": songLinkList[2]
    },
    {
        "position": "4",
        "image": songImgLinkList[3],
        "artists-name": "",
        "album-name": "",
        "song-name": songNameList[3],
        "type": "song",
        "song-link": songLinkList[3]
    },
    {
        "position": "5",
        "image": songImgLinkList[4],
        "artists-name": "",
        "album-name": "",
        "song-name": songNameList[4],
        "type": "song",
        "song-link": songLinkList[4]
    },
    {
        "position": "6",
        "image": songImgLinkList[5],
        "artists-name": "",
        "album-name": "",
        "song-name": songNameList[5],
        "type": "song",
        "song-link": songLinkList[5]
    },
    {
        "position": "7",
        "image": songImgLinkList[6],
        "artists-name": "",
        "album-name": "",
        "song-name": songNameList[6],
        "type": "song",
        "song-link": songLinkList[6]
    },
    {
        "position": "8",
        "image": songImgLinkList[7],
        "artists-name": "",
        "album-name": "",
        "song-name": songNameList[7],
        "type": "song",
        "song-link": songLinkList[7]
    },
    {
        "position": "9",
        "image": songImgLinkList[8],
        "artists-name": "",
        "album-name": "",
        "song-name": songNameList[8],
        "type": "song",
        "song-link": songLinkList[8]
    },
    {
        "position": "10",
        "image": songImgLinkList[9],
        "artists-name": "",
        "album-name": "",
        "song-name": songNameList[9],
        "type": "song",
        "song-link": songLinkList[9]
    }
]

let songUrl = "https://spotify23.p.rapidapi.com/tracks/?ids="
for(let i = 0; i < topSongsIdList.length; i++){
    if(i != 0){
        songUrl = songUrl.concat("%2C", topSongsIdList[i]);
    }else{
        songUrl =  songUrl.concat(topSongsIdList[i]);
    }
}

// to refresh top 10 songs of 2021 list
function refreshTopSongs(topSongs, songImgLinkList, songNameList, songLinkList){
    for (let i = 0; i < topSongs.length; i++) {
        topSongs[i]['image'] =  songImgLinkList[i];
        topSongs[i]['song-name'] =  songNameList[i];
        topSongs[i]["song-link"] = songLinkList[i];
    }
};

// get data of top 10 songs in 2021 using Spotify API
function getSongsData(songUrl){
    const settings = {
        "async": true,
        "crossDomain": true,
        "url": songUrl,
        "method": "GET",
        "headers": {
            "x-rapidapi-host": "spotify23.p.rapidapi.com",
            "x-rapidapi-key": "c2d87869c9msha21d11c122cd6d0p109516jsn2e86939e37a8"
        }
    };
    
    $.ajax(settings).done(function (response) {
        console.log(response);
        for(let i = 0; i < topSongsIdList.length; i++){
            songImgLinkList.push(response.tracks[i].album.images[1].url);
            songNameList.push(response.tracks[i].name);
            songLinkList.push(response.tracks[i]["external_urls"].spotify);
        }
        refreshTopSongs(topSongs, songImgLinkList, songNameList, songLinkList);
        addData(topSongs);
    });
}


let songList = [];
let albumList = [];
let artistList = [];

// get data of albums, songs, and artists that were stored in restDB
function getData(){
    var settings = {
        "async": true,
        "crossDomain": true,
        "url": "https://top10charts-8519.restdb.io/rest/top10charts-storage",
        "method": "GET",
        "headers": {
          "content-type": "application/json",
          "x-apikey": "620ecac234fd621565858766",
          "cache-control": "no-cache"
        }
      }
      
      $.ajax(settings).done(function (response) {
        console.log(response); 
        songList = [];
        artistList = [];
        albumList = [];
        for(let i = 0; i < response.length; i ++){
            if(response[i].type == "song"){
                songList.push(response[i]);
            }else if(response[i].type == "artists"){
                artistList.push(response[i]);
            }else{
                albumList.push(response[i])
            }     
        }
        // load all charts when data are all loaded
        loadCharts();

        // hide loading annimation when data are all loaded
        $('#bg').hide();
      });
}

function topSongsChart(){
    var data = "";
    for (let i = 0; i < songList.length; i++) {
    
        data = `${data}<tr id = '${songList[i]._id}'>
        <td>${songList[i].position}</td>
        <td><img src = "${songList[i].image}"></td>
        <td>${songList[i]["song-name"]}</td>
        <td><a href = "${songList[i]["song-link"]}" class="btn btn-dark" id = "listen-on-spotify" target = "blank">Listen on Spotify</a></td>`

    }
    $('#songRanking tbody').html(data);
}

function topArtistsChart(){
    var data = "";
    for (let i = 0; i < artistList.length; i++) {
    
        data = `${data}<tr id = '${artistList[i]._id}'>
        <td>${artistList[i].position}</td>
        <td><img src = "${artistList[i].image}"></td>
        <td>${artistList[i]["artists-name"]}</td>`
    }
    $('#artistsRanking tbody').html(data);
}

function topAlbumChart(){
    var data = "";
    for (let i = 0; i < albumList.length; i++) {
    
        data = `${data}<tr id = '${albumList[i]._id}'>
        <td>${albumList[i].position}</td>
        <td><img src = "${albumList[i].image}"></td>
        <td>${albumList[i]["album-name"]}</td>
        <td>${albumList[i]["artists-name"]}</td>`
    }
    $('#albumRanking tbody').html(data);
}

function loadCharts(){
    topSongsChart();
    topArtistsChart();
    topAlbumChart();
}

// getArtistsData(artistsUrl);
// getAlbumData(albumUrl);
// getSongsData(songUrl);
getData();