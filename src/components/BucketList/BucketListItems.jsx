export default function BucketListItems({ countries }) {
    return (
        <div className="country-grid">
            {countries.map((country) => (
                <div className="country-card" key={country.cca3}>
                    <img src={country.flags.png} />

                    <h3>{country.name.common}</h3>
                </div>
            ))}
        </div>
    );
}