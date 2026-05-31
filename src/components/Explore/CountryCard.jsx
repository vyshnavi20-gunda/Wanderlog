import { Link } from "react-router-dom";

export default function CountryCard({ country }) {
    return (
        <Link to={`/country/${country.cca3}`} className="country-card">
            <img src={country.flags.png} alt={country.name.common} />

            <h3>{country.name.common}</h3>

            <p>Region: {country.region}</p>

            <p>Population: {country.population}</p>
        </Link>
    );
}