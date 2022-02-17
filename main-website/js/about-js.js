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
    "type": "artists"
},
{
    "position": "2",
    "image": artistsImgLinkList[1],
    "artists-name": artistsNameList[1],
    "album-name": "",
    "song-name": "",
    "type": "artists"
},
{
    "position": "3",
    "image": artistsImgLinkList[2],
    "artists-name": artistsNameList[2],
    "album-name": "",
    "song-name": "",
    "type": "artists"
},
{
    "position": "4",
    "image": artistsImgLinkList[3],
    "artists-name": artistsNameList[3],
    "album-name": "",
    "song-name": "",
    "type": "artists"
},
{
    "position": "5",
    "image": artistsImgLinkList[4],
    "artists-name": artistsNameList[4],
    "album-name": "",
    "song-name": "",
    "type": "artists"
},
{
    "position": "6",
    "image": artistsImgLinkList[5],
    "artists-name": artistsNameList[5],
    "album-name": "",
    "song-name": "",
    "type": "artists"
},
{
    "position": "7",
    "image": artistsImgLinkList[6],
    "artists-name": artistsNameList[6],
    "album-name": "",
    "song-name": "",
    "type": "artists"
},
{
    "position": "8",
    "image": artistsImgLinkList[7],
    "artists-name": artistsNameList[7],
    "album-name": "",
    "song-name": "",
    "type": "artists"
},
{
    "position": "9",
    "image": artistsImgLinkList[8],
    "artists-name": artistsNameList[8],
    "album-name": "",
    "song-name": "",
    "type": "artists"
},
{
    "position": "10",
    "image": artistsImgLinkList[9],
    "artists-name": artistsNameList[9],
    "album-name": "",
    "song-name": "",
    "type": "artists"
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
}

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
}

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
    "type": "album"
},
{
    "position": "2",
    "image": albumImgLinkList[1],
    "artists-name": albumArtistsList[1],
    "album-name": albumNameList[1],
    "song-name": "",
    "type": "album"
},
{
    "position": "3",
    "image": albumImgLinkList[2],
    "artists-name": albumArtistsList[2],
    "album-name": albumNameList[2],
    "song-name": "",
    "type": "album"
},
{
    "position": "4",
    "image": albumImgLinkList[3],
    "artists-name": albumArtistsList[3],
    "album-name": albumNameList[3],
    "song-name": "",
    "type": "album"
},
{
    "position": "5",
    "image": albumImgLinkList[4],
    "artists-name": albumArtistsList[4],
    "album-name": albumNameList[4],
    "song-name": "",
    "type": "album"
},
{
    "position": "6",
    "image": albumImgLinkList[5],
    "artists-name": albumArtistsList[5],
    "album-name": albumNameList[5],
    "song-name": "",
    "type": "album"
},
{
    "position": "7",
    "image": albumImgLinkList[6],
    "artists-name": albumArtistsList[6],
    "album-name": albumNameList[6],
    "song-name": "",
    "type": "album"
},
{
    "position": "8",
    "image": albumImgLinkList[7],
    "artists-name": albumArtistsList[7],
    "album-name": albumNameList[7],
    "song-name": "",
    "type": "album"
},
{
    "position": "9",
    "image": albumImgLinkList[8],
    "artists-name": albumArtistsList[8],
    "album-name": albumNameList[8],
    "song-name": "",
    "type": "album"
},
{
    "position": "10",
    "image": albumImgLinkList[9],
    "artists-name": albumArtistsList[9],
    "album-name": albumNameList[9],
    "song-name": "",
    "type": "album"
}
];

function refreshTopAlbums(topAlbums, albumImgLinkList, albumArtistsList, albumNameList){
    for (let i = 0; i < topAlbums.length; i++) {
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
}

// add data regarding top 10 artists, top 10 albums, and top 10 songs to restDB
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


// getArtistsData(artistsUrl);
// getAlbumData(albumUrl);





// $(document).ready(function () {
//     const settings = {
//         "async": true,
//         "crossDomain": true,
//         "url": "https://spotfiy-charts.p.rapidapi.com/?type=regional&country=global&recurrence=weekly&date=latest",
//         "method": "GET",
//         "headers": {
//             "x-rapidapi-host": "spotfiy-charts.p.rapidapi.com",
//             "x-rapidapi-key": "c2d87869c9msha21d11c122cd6d0p109516jsn2e86939e37a8"
//         }
//     };
    
//     $.ajax(settings).done(function (response) {
//         console.log(response);

//         var data = "";
//         for (let i = 0; i < 10; i++) { // to get the first 10 songs
           
//             data = `${data}<tr id = '${response.content[i].position}'>
//             <td>${response.content[i].position}</td>
//             <td><img src = "${response.content[i].thumbnail}"></td>
//             <td>${response.content[i].track_title}</td>
//             <td>${response.content[i].streams}</td>
//             <td><a href = "${response.content[i].track_url}" class="btn btn-dark" id = "listen-on-spotify" target = "blank">Listen on Spotify</a></td>`

//         }

//         $('#ranking tbody').html(data);
//     });

// })