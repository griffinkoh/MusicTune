$(document).ready(function () {

    let rating = "";
    $('.rating input').on('click', function(){
        rating = $('#' + this.id).val();
    })
    

    $('.submit button').on('click', function(e){
        if($('.status').html() == 'You are not a robot!'){
            let name = $('#name').val();
            let email = $('#email').val();
            let message = $('#message').val();

            let jsondata = 
            {"name": name,
            "email": email,
            "rating": rating,
            "message": message
            };
            
            var settings = {
            "async": true,
            "crossDomain": true,
            "url": "https://musictune-52ac.restdb.io/rest/contact-form",
            "method": "POST",
            "headers": {
                "content-type": "application/json",
                "x-apikey": "620dab5134fd6215658586b7",
                "cache-control": "no-cache"
            },
            "processData": false,
            "data": JSON.stringify(jsondata)
            }

            $.ajax(settings).done(function (response) {
                console.log(response);
            });
        }
    });
    
}); 
