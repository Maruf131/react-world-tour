import { useState } from 'react';
import './Country.css'
const Country = ({country, handleVisitedCountry, showVisitedFlag}) => {
    const [visited, setVisited] = useState(false)
    const {name, flags, cca3} = country;
    const handleVisited =()=>{
        setVisited(!visited)
    }

    return (
        <div className={`country ${visited && 'visited-color'}`}>
            <h3 style={{color: visited ? 'purple' : 'white'}}>Name: {name.common}</h3>
            <img src={flags.png} alt="" />
            <p><small>Code: {cca3}</small></p>
            <button onClick={()=>showVisitedFlag(country)}>Show Falgs</button>
            <button onClick={() =>handleVisitedCountry(country)}>Mark Visited</button><br />
            <button onClick={handleVisited}>{visited? 'Visited' : 'Going'}</button>
            {visited ? 'I have visited this country' : 'i want to visit'}

        </div>
    );
};

export default Country;