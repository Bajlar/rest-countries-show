import { Suspense } from "react";
import Countries from "../Countries/Countries";

const restCountriesUrl =
  "https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital,currencies,population,independent";
const fetchCountriesData = async () => {
  const res = await fetch(restCountriesUrl);
  return res.json();
};

const Main = () => {
  const countriesData = fetchCountriesData();

  return (
    <div>
      <Suspense
        fallback={
          <div
            style={{
              color: "red",
              fontSize: "3em",
              textAlign: "center",
            }}
          >
            Loading countries...
          </div>
        }
      >
        <Countries countriesData={countriesData} />
      </Suspense>
    </div>
  );
};

export default Main;
