const request = require("request");
const readline = require("readline");

// Create interface for terminal input
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Function to get weather data
const getWeather = (country, callback) => {

    const url = `http://api.weatherapi.com/v1/current.json?key=YOUR_API_KEY&q=${country}&aqi=no`;

    request({ url, json: true }, (error, response) => {

        if (error) {
            callback("❌ Unable to connect to the Weather API (Network Error).", undefined);
        }
        else if (response.body.error) {
            callback(`❌ ${response.body.error.message}`, undefined);
        }
        else {

            const data = {
                country: response.body.location.country,
                latitude: response.body.location.lat,
                longitude: response.body.location.lon,
                temperature: response.body.current.temp_c
            };

            callback(undefined, data);
        }

    });

};

// Prompt user
rl.question("Enter the country name: ", (country) => {

    getWeather(country, (error, data) => {

        if (error) {
            console.log(error);
        } else {

            console.log("\n====== Weather Information ======");
            console.log(`Country     : ${data.country}`);
            console.log(`Temperature : ${data.temperature} °C`);
            console.log(`Latitude    : ${data.latitude}`);
            console.log(`Longitude   : ${data.longitude}`);
            console.log("=================================");

        }

        rl.close();
    });

});