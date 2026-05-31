import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Navbar from "../components/Layout/Navbar";
import CountryInfo from "../components/CountryDetail/CountryInfo";

import { getCountryByCode } from "../api/countriesApi";

export default function CountryDetailPage() {
    const { code } = useParams();

    const [country, setCountry] = useState(null);

    useEffect(() => {
        fetchCountry();
    }, []);

    const fetchCountry = async () => {
        const data = await getCountryByCode(code);
        setCountry(data);
    };

    const addToBucketList = (country) => {
        const existing =
            JSON.parse(localStorage.getItem("bucket")) || [];

        existing.push(country);

        localStorage.setItem(
            "bucket",
            JSON.stringify(existing)
        );
    };

    if (!country) {
        return <h2>Loading...</h2>;
    }

    return (
        <div>
            <Navbar />

            <CountryInfo
                country={country}
                addToBucketList={addToBucketList}
            />
        </div>
    );
}