async function getweather() {

    const city=document.getElementById("city").value;
    const apikey="bb1d66107d67538c578bf6f116160dfd";

    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apikey}`

    const res=await fetch(url);
    const data= await res.json();

    document.getElementById("result").innerHTML=
    `<h3>${data.name}</h3>
    <p> temperature: ${data.main.temp}°C</p>
    <p>weather: ${data.weather[0].description}</p>`;
    
}