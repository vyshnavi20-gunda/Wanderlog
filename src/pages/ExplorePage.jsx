import { useEffect, useState } from "react";

import Navbar from "../components/Layout/Navbar";
import SearchBar from "../components/Explore/SearchBar";
import CountryGrid from "../components/Explore/CountryGrid";

import { getCountries } from "../api/countriesApi";

export default function ExplorePage() {
    const [countries, setCountries] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetchCountries();
    }, []);

    const fetchCountries = async () => {
        const data = await getCountries();
        setCountries(data);
    };

    const filteredCountries = countries.filter((country) =>
        country.name.common
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div>
            <Navbar />

            <SearchBar
                search={search}
                setSearch={setSearch}
            />

            <CountryGrid countries={filteredCountries} />
        </div>
    );
}