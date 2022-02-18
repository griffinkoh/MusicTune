# MusicTune
This is our interactive development ASG 2 project


# Your Project overview
Project Name: MusicTune

Project idea: Music guessing game

Overview: 
The goal of this website is to allow people to understand spotify better and what are the beenfits of using it. The game provided uses the songs provided by spotify so that users could experience what spotify offers. Based on the differnt genres available, users will be able to have a broader experience as they can try out different music to see if it suits them.

This website provides a snippet of a song to allow the user to fill in the missing blanks of different songs which consists of different levels and many songs to choose from. The website also allow users to find out more about each genre. Users can easily navigate through the different pages with the navigations tab. Users would be able to test their music knowledge by playing the music quiz with varying difficulties. There will also be a page to promote Spotify and links for users to download the application. Users could also check the top charts of music. There will be a contact form to allow users to provide us feedback or any queries if they have. They can also rate our website.

## Design Process
Our color theme for this website is mainly white, black and green. The color theme is decided to match spotify's color theme as this is a spotify made website. A loading screen is designed for simple loading animations to different parts of the webpages. Since a first good impression is needed for all websites, a visually appealing would be the right choice. Next, for the responsive navigation bar, we used a hamburger menu followed by an 'X' if pressed to give the impression that the menu could be closed. We also used a neon theme to make the menu bar more attractive. The footer is to allow users to navigate to other pages easily and follow or download spotify after looking through the website.

index.html:
For the home page, we decided to use a slideshow to showcase the different features of spotify. For the about MusicTune section, we used lottie icons to provide animations to get the user to feel more involved and would scroll through the page. The about spotify section uses the same concept as well. The design process of the boxes is to use a simple yet attractive design and make it 3D as it would look as if it is protruding out. We did a 2 coloumn design to as we feel it would give users the best view of the information.
Finally, there is a video which is played in a loop and autoplay to tell users more of what spotify is about.

about.html:
This webpage features the top charts of spotify, being top 10 songs, top 10 artists, top 10 albums of 2021. It also contains a video related to Spotify at the top of the page. 

menu.html:
This webpage is made of buttons to allow players to navigate to the choices of their games. The game modes, guess a song and fill in lyrics is provided for players to play different styles and have for fun. They can also choose their genre followed by the difficulty of their choice. To reduce the creation of mulitple html sites, based on the choices of player, we would customise a single html site to fit their choices.
This customisation made use of local storage to pass the data of user choice to ensure that the data are retained when they are redirected to the game page. 

game.html:
This page is the main game. We added instructions to allow users to understand how to play the game. For the different difficulties, they will have different timings and different type of answers or hints.
Furthermore, 3 questions are given to user are randomised according to what the player chose for genre, from a set of 10 songs per genre. Players will be redirected to results.html automatically when the time
is up and their score will be calculated. Players could also calculate their score by clicking on a calculate score button at the bottom of the page even if they still have time remaining.

results.html:
This page shows players the score they achieved from the game, and they could decide if they want to leave or continue playing the game. If they continue to play the game, they will be redirected to menu.html.
If they decide to leave the game, they will be redirected to index.html.
 
contact-form.html:
This page allow users to give their feedback regarding the website and game. Users would need to provide their name and email address. They could give a rating, and give their feedbacks by filling in the textarea.
Before submission, they will have to pass the captcha validation, and data from the form will be sent to restDB upon successful submission.

## Feature ideas
- Feature 1 - Responsive navigation bar at the home page for easy navigation around the website
- Feature 2 - Promote Spotify, with links to download Spotify App on different platforms
- Feature 3 - Links to different pages and sections at the footer of the page for access of the page after a user finishes scrolling through a page
- Feature 4 - Dropdown navigation bar for different pages with same context
- Feature 5 - Mobile responsive
- Feature 6 - Contact form with captcha, and being able to give ratings of the website experience
- Feature 7 - Top charts for music 
- Feature 8 - Different levels of difficulty for greater challenge
- Feature 9 - Lottie animations to provide animations for easy understanding of certain information
- Feature 10 - Provide a link on every question to download Spotify on every quiz 
- Feature 11 - 2 games for users to play with different modes
- Feature 12 - Song randomizer for more variety of games
- Feature 13 - Points system for more challenge
- Feature 14 - Leaderboards for player showcases
- Feature 15 - Hint button if user are unsure of how continue the game

## Technologies Used

In this section, you should mention all of the languages, frameworks, libraries, and any other tools that you have used to construct this project. For each, provide its name, a link to its official site and a short sentence of why it was used.

- [JQuery](https://jquery.com)
    - The project uses **JQuery** to simplify DOM manipulation

- [HTML]
    - This project will use html to create the structure of the website

- [CSS]
    - To beautify the website

-[JavaScript]
    - Add interactions to our website
    
- [Bootstrap](https://getbootstrap.com/docs/5.0/getting-started/introduction/)
    - Templates for designing our website

- [API]
    - Use API for our database to create, read, update and delete data
    - RapidAPI (https://rapidapi.com/)
      - Uses RapidAPI to use APIs it provides
      - It also allows ease of use of the APIs provided on the platform
  
    - Spotify (https://rapidapi.com/Glavier/api/spotify23/)
      - Uses the Spotify API provided by RapidAPI to get data of songs, artists, albums and more that are available on Spotify.
  
    - Spotfiy Charts(https://rapidapi.com/Glavier/api/spotfiy-charts/)
      - Uses Spotfiy Charts API provided by RapidAPI to get the top charts of songs on Spotify

- [Lottie](https://lottiefiles.com)
    - This project uses lottie for simple loading animation pages

- [FontAwesome](https://fontawesome.com)
    - This project uses fonts for some buttons

-[Adobe Fonts](https://fonts.adobe.com)
  - Adobe Fonts are used on certain parts of the page for fonts.

## Testing
- Tested game idea
- Tested Spotify API to retrieve data of songs needed
- Tested Spotfiy Charts API to retrieve top charts of songs
- Tested RestDB to store data required for the game 
- Tested the use of local storage to store player's game choice and modify the game according to player's selections.

## Credits
- Footer
  - Download on the App Store badge (https://developer.apple.com/app-store/marketing/guidelines/)
  - Get it on Google Play badge (https://play.google.com/intl/en_us/badges/) 
  - Get it from Microsoft badge (https://developer.microsoft.com/en-us/microsoft-store/badges/)
  - Instagram logo (https://www.iconfinder.com/iconsets/social-media-rounded-corners)
  - Twitter logo (https://www.iconfinder.com/iconsets/social-media-rounded-corners)
  - Facebook logo (https://www.iconfinder.com/iconsets/social-media-rounded-corners)
  
- Game
  - Hint for hard mode
    -Electronic/Dance
      - Faded (https://stock.adobe.com/sg/search?k=fade+away&search_type=recentsearch&asset_id=335242603)
    
      - Play (https://stock.adobe.com/sg/contributor/202811106/oksana-kuzmina?load_type=author&prev_url=detail&asset_id=76035644)

      - Bad Habits - MEDUZA Remix (https://stock.adobe.com/sk/search?creator_id=202134576&filters%5Bcontent_type%3Aphoto%5D=1&filters%5Bcontent_type%3Aillustration%5D=1&filters%5Bcontent_type%3Azip_vector%5D=1&filters%5Bcontent_type%3Avideo%5D=1&filters%5Bcontent_type%3Atemplate%5D=1&filters%5Bcontent_type%3A3d%5D=1&filters%5Bis_editorial%5D=all&filters%5Bfetch_excluded_assets%5D=1&filters%5Bcontent_type%3Aimage%5D=1&order=relevance&safe_search=1&k=bad+habit&search_page=1&search_type=usertyped&acp=&aco=bad+habit&get_facets=0&asset_id=253086661)

      - Lose Control (https://stock.adobe.com/sg/search?filters%5Bcontent_type%3Aphoto%5D=1&filters%5Bcontent_type%3Aillustration%5D=1&filters%5Bcontent_type%3Azip_vector%5D=1&filters%5Bcontent_type%3Avideo%5D=1&filters%5Bcontent_type%3Atemplate%5D=1&filters%5Bcontent_type%3A3d%5D=1&filters%5Bcontent_type%3Aimage%5D=1&order=relevance&safe_search=1&k=puppet+string&limit=100&search_page=1&search_type=usertyped&acp=&aco=puppet+string&get_facets=0&asset_id=410581457)

      - Down (https://stock.adobe.com/sk/search?filters%5Bcontent_type%3Aphoto%5D=1&filters%5Bcontent_type%3Aillustration%5D=1&filters%5Bcontent_type%3Azip_vector%5D=1&filters%5Bcontent_type%3Avideo%5D=1&filters%5Bcontent_type%3Atemplate%5D=1&filters%5Bcontent_type%3A3d%5D=1&filters%5Bcontent_type%3Aimage%5D=1&order=relevance&safe_search=1&k=control+loss&limit=100&search_page=1&search_type=usertyped&acp=&aco=control+loss&get_facets=0&asset_id=466392082)

      - On My Way (https://stock.adobe.com/sg/search?filters%5Bcontent_type%3Aphoto%5D=1&filters%5Bcontent_type%3Aillustration%5D=1&filters%5Bcontent_type%3Azip_vector%5D=1&filters%5Bcontent_type%3Avideo%5D=1&filters%5Bcontent_type%3Atemplate%5D=1&filters%5Bcontent_type%3A3d%5D=1&filters%5Bcontent_type%3Aimage%5D=1&order=relevance&safe_search=1&k=puppet+string&limit=100&search_page=1&search_type=usertyped&acp=&aco=puppet+string&get_facets=0&asset_id=410581457)
    
      - Takeaway (https://stock.adobe.com/sg/search?filters%5Bcontent_type%3Aphoto%5D=1&filters%5Bcontent_type%3Aillustration%5D=1&filters%5Bcontent_type%3Azip_vector%5D=1&filters%5Bcontent_type%3Avideo%5D=1&filters%5Bcontent_type%3Atemplate%5D=1&filters%5Bcontent_type%3A3d%5D=1&filters%5Bcontent_type%3Aimage%5D=1&k=takeaway&order=relevance&safe_search=1&limit=100&search_page=1&search_type=usertyped&acp=&aco=takeaway&get_facets=0&asset_id=308463311)

      - Lily (https://stock.adobe.com/sg/search/images?filters%5Bcontent_type%3Aphoto%5D=1&filters%5Bcontent_type%3Aillustration%5D=1&filters%5Bcontent_type%3Azip_vector%5D=1&filters%5Bcontent_type%3Avideo%5D=0&filters%5Bcontent_type%3Atemplate%5D=0&filters%5Bcontent_type%3A3d%5D=0&filters%5Bcontent_type%3Aaudio%5D=0&filters%5Binclude_stock_enterprise%5D=0&filters%5Bis_editorial%5D=0&filters%5Bfree_collection%5D=0&filters%5Bcontent_type%3Aimage%5D=1&k=lily+flower&order=relevance&price%5B%24%5D=1&safe_search=1&native_visual_search=620b378452d08&similar_content_id=&model_id=&serie_id=&find_similar_by=all&search_page=1&search_type=visual-search-browse&get_facets=0&asset_id=425716349)

      - Darkside (https://stock.adobe.com/sk/search?filters%5Bcontent_type%3Aphoto%5D=1&filters%5Bcontent_type%3Aillustration%5D=1&filters%5Bcontent_type%3Azip_vector%5D=1&filters%5Bcontent_type%3Avideo%5D=1&filters%5Bcontent_type%3Atemplate%5D=1&filters%5Bcontent_type%3A3d%5D=1&filters%5Bcontent_type%3Aimage%5D=1&k=moon+dark+side&order=relevance&safe_search=1&limit=100&search_page=1&search_type=usertyped&acp=&aco=moon+dark+side&get_facets=0)
    
      - Alone (https://stock.adobe.com/sg/search?creator_id=201376482&filters%5Bcontent_type%3Aphoto%5D=1&filters%5Bcontent_type%3Aillustration%5D=1&filters%5Bcontent_type%3Azip_vector%5D=1&filters%5Bcontent_type%3Avideo%5D=1&filters%5Bcontent_type%3Atemplate%5D=1&filters%5Bcontent_type%3A3d%5D=1&filters%5Bis_editorial%5D=all&filters%5Bfetch_excluded_assets%5D=1&filters%5Bcontent_type%3Aimage%5D=1&native_visual_search=620b289e43908&order=relevance&safe_search=1&k=alone&search_page=1&search_type=usertyped&acp=&aco=alone&get_facets=0&asset_id=164078089)

    - Pop
      - Freedom! '90 (https://stock.adobe.com/sg/search?filters%5Bcontent_type%3Aphoto%5D=1&filters%5Bcontent_type%3Aillustration%5D=1&filters%5Bcontent_type%3Azip_vector%5D=1&filters%5Bcontent_type%3Avideo%5D=1&filters%5Bcontent_type%3Atemplate%5D=1&filters%5Bcontent_type%3A3d%5D=1&filters%5Bcontent_type%3Aimage%5D=1&k=statue+of+liberty&order=relevance&safe_search=1&search_page=1&search_type=autosuggest&acp=1&aco=statue+of+li&get_facets=0&asset_id=125868270)

      - La Da Dee (https://i.scdn.co/image/ab67616d0000b273095d94a0dde45671c5bdfb45)

      - Snowman (https://stock.adobe.com/search?k=snowman&asset_id=297205900)

      - STAY (with Justin Bieber) (https://i.scdn.co/image/ab67616d0000b2738e6551a2944764bc8e33a960)

      - Happier Than Ever (https://stock.adobe.com/search?filters%5Bcontent_type%3Aphoto%5D=0&filters%5Bcontent_type%3Aillustration%5D=0&filters%5Bcontent_type%3Azip_vector%5D=1&filters%5Bcontent_type%3Avideo%5D=0&filters%5Bcontent_type%3Atemplate%5D=0&filters%5Bcontent_type%3A3d%5D=0&filters%5Bcontent_type%3Aaudio%5D=0&filters%5Binclude_stock_enterprise%5D=0&filters%5Bis_editorial%5D=0&filters%5Bfree_collection%5D=0&filters%5Bcontent_type%3Aimage%5D=1&k=smile&order=relevance&safe_search=1&limit=100&search_type=usertyped&search_page=1&acp=&aco=smile&get_facets=1&asset_id=211100111)

      - Maps (https://stock.adobe.com/search?filters%5Bcontent_type%3Azip_vector%5D=1&filters%5Bcontent_type%3Aimage%5D=1&k=maps&order=relevance&safe_search=1&limit=100&search_type=usertyped&search_page=1&acp=&aco=maps&get_facets=1&asset_id=265425493)

      - Shivers (https://stock.adobe.com/sg/search?filters%5Bcontent_type%3Azip_vector%5D=1&filters%5Bcontent_type%3Aimage%5D=1&filters%5Bcontent_type%3Aphoto%5D=1&filters%5Bcontent_type%3Aillustration%5D=1&filters%5Bcontent_type%3Avideo%5D=0&filters%5Bcontent_type%3Atemplate%5D=0&filters%5Bcontent_type%3A3d%5D=0&k=shiver&order=relevance&safe_search=1&limit=100&search_type=filter-select&search_page=1&acp=&aco=shiver&get_facets=1&asset_id=438550400)

      - Love Myself (https://stock.adobe.com/search?creator_id=208361269&filters%5Bcontent_type%3Aphoto%5D=1&filters%5Bcontent_type%3Aillustration%5D=1&filters%5Bcontent_type%3Azip_vector%5D=1&filters%5Bcontent_type%3Avideo%5D=1&filters%5Bcontent_type%3Atemplate%5D=1&filters%5Bcontent_type%3A3d%5D=1&filters%5Bis_editorial%5D=all&filters%5Bfetch_excluded_assets%5D=1&filters%5Bcontent_type%3Aimage%5D=1&order=relevance&safe_search=1&k=self&search_page=1&search_type=usertyped&acp=&aco=self&get_facets=0&asset_id=422114018)

      - Unstoppable (https://stock.adobe.com/search?filters%5Bcontent_type%3Aphoto%5D=0&filters%5Bcontent_type%3Aillustration%5D=0&filters%5Bcontent_type%3Azip_vector%5D=1&filters%5Bcontent_type%3Avideo%5D=0&filters%5Bcontent_type%3Atemplate%5D=0&filters%5Bcontent_type%3A3d%5D=0&filters%5Bcontent_type%3Aaudio%5D=0&filters%5Binclude_stock_enterprise%5D=0&filters%5Bis_editorial%5D=0&filters%5Bfree_collection%5D=0&filters%5Bcontent_type%3Aimage%5D=1&k=unstoppable&order=relevance&safe_search=1&search_type=filter-select&get_facets=1&asset_id=141252877)

      - Cheap Thrills (https://stock.adobe.com/search?filters%5Bcontent_type%3Aphoto%5D=0&filters%5Bcontent_type%3Aillustration%5D=0&filters%5Bcontent_type%3Azip_vector%5D=1&filters%5Bcontent_type%3Avideo%5D=0&filters%5Bcontent_type%3Atemplate%5D=0&filters%5Bcontent_type%3A3d%5D=0&filters%5Bcontent_type%3Aimage%5D=1&k=cash+&order=relevance&safe_search=1&search_type=filter-select&get_facets=1&asset_id=311318926)

    - Hip Hop/Rap
      - Venom - Music From The Motion Picture (https://stock.adobe.com/search/images?filters%5Bcontent_type%3Azip_vector%5D=1&filters%5Bcontent_type%3Aimage%5D=1&filters%5Bcontent_type%3Aphoto%5D=1&filters%5Bcontent_type%3Aillustration%5D=1&k=venom&order=relevance&safe_search=1&limit=100&search_page=1&search_type=filter-select&acp=&aco=venom&get_facets=1&asset_id=203272541)

      - Face Off (https://stock.adobe.com/search/images?filters%5Bcontent_type%3Azip_vector%5D=1&filters%5Bcontent_type%3Aimage%5D=1&k=compete&order=relevance&price%5B%24%5D=1&safe_search=1&limit=100&search_type=usertyped&search_page=1&acp=&aco=compete&get_facets=1&asset_id=408968134)

      - Ultimate (https://stock.adobe.com/search/images?filters%5Bcontent_type%3Aphoto%5D=1&filters%5Bcontent_type%3Aillustration%5D=1&filters%5Bcontent_type%3Azip_vector%5D=1&filters%5Bcontent_type%3Aimage%5D=1&filters%5Bcontent_type%3Avideo%5D=0&filters%5Bcontent_type%3Atemplate%5D=0&filters%5Bcontent_type%3A3d%5D=0&filters%5Bcontent_type%3Aaudio%5D=0&filters%5Binclude_stock_enterprise%5D=0&filters%5Bis_editorial%5D=0&filters%5Bfree_collection%5D=0&k=ultimate&order=relevance&safe_search=1&limit=100&search_page=1&search_type=remove-breadcrumb&acp=&aco=ultimate&get_facets=0&asset_id=248134575)

      - INDUSTRY BABY (feat. Jack Harlow) (https://stock.adobe.com/search/images?filters%5Bcontent_type%3Aphoto%5D=1&filters%5Bcontent_type%3Aillustration%5D=1&filters%5Bcontent_type%3Azip_vector%5D=1&filters%5Bcontent_type%3Avideo%5D=0&filters%5Bcontent_type%3Atemplate%5D=0&filters%5Bcontent_type%3A3d%5D=0&filters%5Bcontent_type%3Aaudio%5D=0&filters%5Binclude_stock_enterprise%5D=0&filters%5Bis_editorial%5D=0&filters%5Bfree_collection%5D=0&filters%5Bcontent_type%3Aimage%5D=1&k=baby&order=relevance&price%5B%24%5D=1&safe_search=1&limit=100&search_type=filter-select&search_page=1&get_facets=1&asset_id=261865802)
  
      - RAPSTAR (https://stock.adobe.com/search?k=starry+sky&safe_search=1&filters%5Bcontent_type%3Aillustration%5D=1&filters%5Bcontent_type%3Aimage%5D=1&filters%5Bcontent_type%3Aphoto%5D=1&filters%5Bcontent_type%3Azip_vector%5D=1&order=relevance&limit=100&search_type=usertyped&search_page=1&acp=&aco=starry+sky&get_facets=0&asset_id=335002255)
      
      - XO Tour Llif3 (https://stock.adobe.com/search/images?filters%5Bcontent_type%3Aphoto%5D=0&filters%5Bcontent_type%3Aillustration%5D=0&filters%5Bcontent_type%3Azip_vector%5D=1&filters%5Bcontent_type%3Aimage%5D=1&filters%5Bcontent_type%3Avideo%5D=0&filters%5Bcontent_type%3Atemplate%5D=0&filters%5Bcontent_type%3A3d%5D=0&filters%5Bcontent_type%3Aaudio%5D=0&filters%5Binclude_stock_enterprise%5D=0&filters%5Bis_editorial%5D=0&k=tour+guide&order=relevance&safe_search=1&limit=100&search_page=1&search_type=usertyped&acp=&aco=tour+guide&get_facets=1&asset_id=229326191)
      
      - Spiral (https://stock.adobe.com/search/images?filters%5Bcontent_type%3Azip_vector%5D=1&filters%5Bcontent_type%3Aimage%5D=1&k=spiral+&order=relevance&safe_search=1&limit=100&search_page=1&search_type=usertyped&acp=&aco=spiral+&get_facets=1&asset_id=66050932)
      
      - Me Vs Me (https://stock.adobe.com/search/images?filters%5Bcontent_type%3Aphoto%5D=0&filters%5Bcontent_type%3Aillustration%5D=0&filters%5Bcontent_type%3Azip_vector%5D=1&filters%5Bcontent_type%3Aimage%5D=1&filters%5Bcontent_type%3Avideo%5D=0&filters%5Bcontent_type%3Atemplate%5D=0&filters%5Bcontent_type%3A3d%5D=0&filters%5Bcontent_type%3Aaudio%5D=0&filters%5Binclude_stock_enterprise%5D=0&filters%5Bis_editorial%5D=0&filters%5Bfree_collection%5D=0&k=fight+with+yourself&order=relevance&price%5B%24%5D=1&safe_search=1&limit=100&search_page=1&search_type=filter-select&acp=&aco=fight+with+yourself&get_facets=1&asset_id=396760147)

      - Godzilla (feat. Juice WRLD) (https://stock.adobe.com/search/images?filters%5Bcontent_type%3Azip_vector%5D=1&filters%5Bcontent_type%3Aimage%5D=1&k=godzilla&order=relevance&price%5B%24%5D=1&safe_search=1&search_page=1&search_type=usertyped&acp=&aco=godzilla&get_facets=1&asset_id=218541726)
  
      - Rap God (https://stock.adobe.com/search/images?filters%5Bcontent_type%3Azip_vector%5D=1&filters%5Bcontent_type%3Aimage%5D=1&k=rap+god&order=relevance&price%5B%24%5D=1&safe_search=1&limit=100&search_page=1&search_type=usertyped&acp=&aco=rap+god&get_facets=1&asset_id=130699124)

- listening-is-everything.mp4 (https://vimeo.com/458777440?embedded=true&source=vimeo_logo&owner=2317729)

- about.html
  - Reference for chart ranking (From Spotify Charts Instagram)
    - Songs(https://www.instagram.com/p/CW8gkxFF9vk/?utm_medium=share_sheet)
    - Artists(https://www.instagram.com/p/CW8hIwVlp96/?utm_medium=share_sheet)
    - Albums(https://www.instagram.com/p/CW8f_-_lBDE/?utm_medium=share_sheet)

- photos
  - https://www.google.com/url?sa=i&url=https%3A%2F%2F1000logos.net%2Fspotify-logo%2F&psig=AOvVaw1kInbSfG68sMs6ZSaMn652&ust=1645176676331000&source=images&cd=vfe&ved=0CAsQjRxqFwoTCMDx2e22hvYCFQAAAAAdAAAAABAj

  - https://www.google.com/url?sa=i&url=https%3A%2F%2Ftechcrunch.com%2F2019%2F12%2F05%2Fspotify-wrapped-expands-to-include-your-favorite-music-from-the-decade-plus-podcaster-metrics%2F&psig=AOvVaw00KC7WAHZfemhsqSJRezGO&ust=1645194180641000&source=images&cd=vfe&ved=0CAsQjRxqFwoTCMCzm4j4hvYCFQAAAAAdAAAAABAD

  - https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.liputan6.com%2Ftekno%2Fread%2F4725833%2Fcara-buat-spotify-wrapped-2021-dan-bagikan-ke-media-sosial&psig=AOvVaw2XKyXJ8Ms5C6ugy_NDPh54&ust=1645194375925000&source=images&cd=vfe&ved=0CAsQjRxqFwoTCOCckOX4hvYCFQAAAAAdAAAAABAK

  - https://stock.adobe.com/search?filters%5Bcontent_type%3Aillustration%5D=1&filters%5Bcontent_type%3Azip_vector%5D=1&filters%5Bcontent_type%3Aimage%5D=1&k=listening+music&order=relevance&safe_search=1&limit=100&search_page=2&search_type=pagination&acp=6&aco=music&get_facets=0&asset_id=327834479

  -https://www.google.com/url?sa=i&url=https%3A%2F%2Flaunchberg.com%2Fhow-to-get-spotify-premium%2F&psig=AOvVaw2MqmJxMUM3VHLssG0jYHfW&ust=1644591724007000&source=images&cd=vfe&ved=0CAsQjRxqFwoTCIjqw-Cz9fUCFQAAAAAdAAAAABAK


Contributions: 
Koh Jun Hao Griffin 
- Front end developer
- Designed wireframe
- Helped with game idea
- Helped with game backend
- Helped with suggestions of images


Goh Shan Lun
- Backend developer
- Designed wireframe
- Helped with game idea
- Helped with game frontend
- Helped with suggestions of images

