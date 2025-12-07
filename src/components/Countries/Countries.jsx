import { use, useState } from "react";
import Country from "./Country";
import "./Countries.css";

const Countries = ({ countriesData }) => {
  const countries = use(countriesData);
  const [visitedCountries, setVisitedCountries] = useState([]);

  const handleVisitedCountries = (country) => {
    const newVisitedCountries = [...visitedCountries, country];
    setVisitedCountries(newVisitedCountries);
  };

  return (
    <div className="container">
      <h1 className="section-title">All Countries: {countries.length}</h1>
      <h2 className="count">
        Visited Countries Count: {visitedCountries.length}
      </h2>
      <div>
        {visitedCountries.map((country, index) => (
          <p key={index}>{country.name.common}</p>
        ))}
      </div>
      <div className="country-container">
        {countries.map((country, index) => (
          <Country
            key={index}
            country={country}
            handleVisitedCountries={handleVisitedCountries}
          />
        ))}
      </div>
    </div>
  );
};

export default Countries;
