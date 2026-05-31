export default function CountryInfo({
    country,
    addToBucketList,
}) {
    return (
        <div className="country-info">
            <img src={country.flags.png} />

            <h1>{country.name.common}</h1>

            <p>Capital: {country.capital}</p>

            <p>Region: {country.region}</p>

            <p>Population: {country.population}</p>

            <button onClick={() => addToBucketList(country)}>
                Add To Bucket List
            </button>
        </div>
    );
}