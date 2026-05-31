import axios from "axios";

const BASE_URL =
    "https://restcountries.com/v3.1/all?fields=name,flags,population,region,cca3";

export const getCountries = async () => {
    const response = await axios.get(BASE_URL);
    return response.data;
};

export const getCountryByCode = async (code) => {
    const response = await axios.get(
        `https://restcountries.com/v3.1/alpha/${code}`
    );

    return response.data[0];
};