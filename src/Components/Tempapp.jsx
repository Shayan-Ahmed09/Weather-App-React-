import React, { useEffect, useState } from "react";
import "./css/style.css";

const Tempapp = () => {
    const [city, setCity] = useState(null);
    const [search, setSearch] = useState("Karachi");

    useEffect(() => {
        const fetchApi = async () => {
            const url = `http://api.openweathermap.org/data/2.5/weather?q=${search}&appid=77b0b3c3fd7f9e8fa5515992def277ef`;
            const Response = await fetch(url);
            const rejson = await Response.json();
            console.log(rejson);
            setCity(rejson);
        };

        fetchApi();
    }, [search]);

    return (
        <>
            <div className="box">
                <div className="inputData">
                    <input
                        type="search"
                        className="inputFeild"
                        onChange={(event) => setSearch(event.target.value)}
                        value={search}
                    />
                </div>

                {city && city.main ? (
                    <div className="info">
                        <h2 className="location">
                            <i className="fas fa-street-view"></i> {city.name}
                        </h2>
                        <h1 className="temp">
                            {(city.main.temp - 273.15).toFixed(2)} °C
                        </h1>
                        <h3 className="tempmin_max">
                            Min: {(city.main.temp_min - 273.15).toFixed(2)} °C | Max: {(city.main.temp_max - 273.15).toFixed(2)} °C
                        </h3>
                    </div>
                ) : (
                    <p>Loading...</p>
                )}

                <div className="wave-one"></div>
                <div className="wave-two"></div>
                <div className="wave-three"></div>
            </div>
        </>
    );
};

export default Tempapp;
