// const apiKey=weather_api_key;
const apiUrl="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const searchBox=document.querySelector(".search input");
const searchBtn=document.querySelector(".search button")
const weatherIcon=document.querySelector(".weather-icon");


async function checkWeather(city){
    const response=await fetch(apiUrl + city + `&appid=${apiKey}`);
     
    if(response.status==404){
        document.querySelector(".error").style.display="block";
        document.querySelector(".weather").style.display="none";
    }
    else{
        var data=await response.json();
        document.querySelector(".city").innerHTML=data.name;
        document.querySelector(".temp").innerHTML=Math.round(data.main.temp)+"°C";
        document.querySelector(".humidity").innerHTML=data.main.humidity+"%";
        document.querySelector(".wind").innerHTML=data.wind.speed+"km/h";

        if(data.weather[0].main=="Clouds"){
           weatherIcon.src="./weather-app-img/images/clouds.png";
        }
        else if(data.weather[0].main=="Clear"){
            weatherIcon.src="./weather-app-img/images/clear.png";
        }
        else if(data.weather[0].main=="Rain"){
            weatherIcon.src="./weather-app-img/images/rain.png";
        }
        else if(data.weather[0].main=="Drizzle"){
            weatherIcon.src="./weather-app-img/images/drizzle.png";
        }
        else if(data.weather[0].main=="Mist"){
           weatherIcon.src="./weather-app-img/images/mist.png";
        }

        document.querySelector(".weather").style.display = "block";
        document.querySelector(".error ").style.display="none";

    }
    
}

searchBtn.addEventListener("click",()=>{
    checkWeather(searchBox.value);
})


// {"coord":{"lon":10.5,"lat":51.5},"weather":[{"id":804,"main":"Clouds","description":"overcast clouds","icon":"04d"}],
// "base":"stations","main":{"temp":292.75,"feels_like":292.28,"temp_min":292.75,"temp_max":292.75,"pressure":1009,"humidity":58,"sea_level":1009,"grnd_level":976},"visibility":10000,"wind":{"speed":2.44,"deg":231,"gust":4.36},"clouds":{"all":95},"dt":1756833979,"sys":{"country":"DE","sunrise":1756787546,"sunset":1756836202},
// "timezone":7200,"id":2921044,"name":"Germany","cod":200}