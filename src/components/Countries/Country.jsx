import { useState } from "react";
import "./Country.css";

const Country = ({ country, handleVisitedCountries }) => {
  const { flags, name, independent, capital, region, population } = country;
  const [visited, setVisited] = useState(false);

  const handleBtnCombined = () => {
    // setVisited(true);

    // if (visited === true) {
    //   setVisited(false);
    // } else {
    //   setVisited(true);
    // }

    setVisited(!visited);
    handleVisitedCountries(country);
  };

  return (
    <div className={`country ${visited && "country-visited"}`}>
      <img className="img" src={flags.png} alt={flags.alt} />
      <h2>Name: {name.common}</h2>
      <p>Official: {name.official}</p>
      <p>Independent: {independent === true ? "✅ Yes" : "❌ No"}</p>
      <p>Capital: {capital[0]}</p>
      <p>Region: {region}</p>
      <p>Population: {population}</p>
      <button
        onClick={handleBtnCombined}
        className={visited ? "btn-visited" : "btn-not-visited"}
      >
        {visited ? "Visited ✅ Yes" : "Not Visited"}
      </button>
    </div>
  );
};

export default Country;
