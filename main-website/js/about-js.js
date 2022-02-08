$(document).ready(function () {
    $("#bg").fadeOut(0);
    // const settings = {
    //     "async": true,
    //     "crossDomain": true,
    //     "url": "https://spotfiy-charts.p.rapidapi.com/?type=regional&country=global&recurrence=weekly&date=latest",
    //     "method": "GET",
    //     "headers": {
    //         "x-rapidapi-host": "spotfiy-charts.p.rapidapi.com",
    //         "x-rapidapi-key": "c2d87869c9msha21d11c122cd6d0p109516jsn2e86939e37a8"
    //     }
    // };
    
    // $.ajax(settings).done(function (response) {
    //     console.log(response);

    //     var data = "";
    //     for (let i = 0; i < 10; i++) { // to get the first 10 songs
           
    //         data = `${data}<tr id = '${response.content[i].position}'>
    //         <td>${response.content[i].position}</td>
    //         <td><img src = "${response.content[i].thumbnail}"></td>
    //         <td>${response.content[i].track_title}</td>
    //         <td>${response.content[i].streams}</td>
    //         <td><a href = "${response.content[i].track_url}" class="btn btn-dark" target = "blank">Listen on Spotify</a></td>`

    //     }

    //     $('#ranking tbody').html(data);
    // });

})