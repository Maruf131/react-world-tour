import { useEffect, useState } from "react";
import Country from "../country/Country";
import "./Countries.css";

const Countries = () => {
  const [countries, setCountries] = useState([]);
// vISITED COUNTRY START
  const [visitedCountries, setVisitedCountries] = useState([]);
  const [showFlag, setShowFlag] = useState([]);

  // Show flag
  const showVisitedFlag = flag =>{
    const newFlags = [...showFlag, flag];
    setShowFlag(newFlags)
    
  }
 // Visited country 
  const handleVisitedCountry = country =>{
    const newVisitedCountry =[...visitedCountries, country];
    setVisitedCountries(newVisitedCountry);
    
  }

// VISITED COUNTRY END
  useEffect(() => {
    fetch("https://restcountries.com/v3.1/independent?status=true")
      .then((res) => res.json())
      .then((data) => setCountries(data));
  }, []);
  return (
    <div>
      <h3>Countries: {countries.length}</h3>
      <div className="flag-container">
        <h4>Show Flag</h4>
        {
          showFlag.map(flag => <img src ={flag.flags.png}></img>)
        }
      </div>
      <div>
        <h4>Visited Countries</h4>
        <ul>
          {
            visitedCountries.map(country => <li>{country.name.common}</li>)
          }
        </ul>
      </div>
      <div className="country-container">
        {
        countries.map((country) => (<Country 
          handleVisitedCountry ={handleVisitedCountry}
          showVisitedFlag ={showVisitedFlag} 
          country={country}></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
