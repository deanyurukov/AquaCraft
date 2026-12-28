import { speedyUsername, speedyPassword, pigeonKey, pigeonSecret } from "../config.js";

const CACHE_TTL = 7 * 24 * 60 * 60 * 1000; // 7 days

const courierCache = {
    econt: {
        offices: [],
        lastUpdated: null,
    },
    speedy: {
        offices: [],
        lastUpdated: null,
    },
    pigeon: {
        offices: [],
        lastUpdated: null,
    }
};

const citiesCache = {
    econt: {
        cities: [],
        lastUpdated: null,
    },
    speedy: {
        cities: [],
        lastUpdated: null,
    },
    pigeon: {
        cities: [],
        lastUpdated: null,
    }
};

export async function getCheckoutLocations() {
    const speedyOffices = await getSpeedyOffices();
    const econtOffices = await getEcontOffices();
    const pigeonOffices = await getPigeonOffices();

    const speedyCities = await getSpeedyCities();
    const econtCities = await getEcontCities();
    const pigeonCities = await getPigeonCities();

    const getOfficeCities = offices => [...new Map(
        offices.map(office => [office.city.id, office.city])
    ).values()].sort((a, b) => a.name.localeCompare(b.name));

    return {
        offices: {
            speedy: speedyOffices,
            econt: econtOffices,
            pigeon: pigeonOffices
        },
        officeCities: {
            speedy: getOfficeCities(speedyOffices),
            econt: getOfficeCities(econtOffices),
            pigeon: getOfficeCities(pigeonOffices)
        },
        addressCities: {
            speedy: speedyCities,
            econt: econtCities,
            pigeon: pigeonCities
        }
    };
}

async function getSpeedyOffices() {
    const cache = courierCache.speedy;

    if (cache.lastUpdated && Date.now() - cache.lastUpdated < CACHE_TTL) {
        return cache.offices;
    }

    try {
        const res = await fetch("https://api.speedy.bg/v1/location/office", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                userName: speedyUsername,
                password: speedyPassword
            })
        });

        if (!res.ok) {
            throw new Error(`Speedy API error: ${res.status}`);
        }

        const data = (await res.json()).offices;

        cache.offices = data.map(office => ({
            id: office.id,
            bg: office.name,
            en: office.nameEn,
            address: office.address.fullAddressString,
            city: {
                id: office.address.siteId,
                name: office.address.siteName
            }
        })).sort((a, b) => a.city.name.localeCompare(b.city.name));

        cache.lastUpdated = Date.now();
    }
    catch (e) {
        console.error(e.message);
    }
    finally {
        return cache.offices;
    }
}

async function getEcontOffices() {
    const cache = courierCache.econt;

    if (cache.lastUpdated && Date.now() - cache.lastUpdated < CACHE_TTL) {
        return cache.offices;
    }

    try {
        const res = await fetch("https://ee.econt.com/services/Nomenclatures/NomenclaturesService.getOffices.json");

        if (!res.ok) {
            throw new Error(`Econt API error: ${res.status}`);
        }

        const data = (await res.json()).offices;

        cache.offices = data.map(office => ({
            id: office.id,
            bg: office.name,
            en: office.nameEn,
            address: office.address.fullAddress.trim(),
            city: {
                id: office.address.city.id,
                name: office.address.city.name
            }
        })).sort((a, b) => a.city.name.localeCompare(b.city.name));

        cache.lastUpdated = Date.now();
    }
    catch (e) {
        console.error(e.message);
    }
    finally {
        return cache.offices;
    }
}

async function getPigeonOffices() {
    const cache = courierCache.pigeon;

    if (cache.lastUpdated && Date.now() - cache.lastUpdated < CACHE_TTL) {
        return cache.offices;
    }

    try {
        const data = await getAllPigeonPages("https://api-demo.pigeonexpress.com/v1/offices");

        cache.offices = data.map(office => ({
            id: office.id,
            bg: office.name,
            en: office.name,
            address: office.address,
            city: {
                id: office.city.id,
                name: office.city.name
            }
        })).sort((a, b) => a.city.name.localeCompare(b.city.name));

        cache.lastUpdated = Date.now();
    }
    catch (e) {
        console.error(e.message);
    }
    finally {
        return cache.offices;
    }
}

async function getSpeedyCities() {
    const cache = citiesCache.speedy;

    if (cache.lastUpdated && Date.now() - cache.lastUpdated < CACHE_TTL) {
        return cache.cities;
    }

    try {
        const res = await fetch("https://api.speedy.bg/v1/location/site/csv/100", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                userName: speedyUsername,
                password: speedyPassword
            })
        });

        if (!res.ok) {
            throw new Error(`Speedy API error: ${res.status}`);
        }

        const csv = await res.text();

        const cities = csv
            .trim()
            .split("\n")
            .splice(1)
            .map(line => {
                const fields = line.split(",");

                return {
                    id: Number(fields[0]),
                    name: `${fields[5]}, общ. ${fields[7]}, обл. ${fields[9]}`,
                };
            }).sort((a, b) => a.name.localeCompare(b.name));

        cache.cities = cities;

        cache.lastUpdated = Date.now();
    }
    catch (e) {
        console.error(e.message);
    }
    finally {
        return cache.cities;
    }
}

async function getEcontCities() {
    const cache = citiesCache.econt;

    if (cache.lastUpdated && Date.now() - cache.lastUpdated < CACHE_TTL) {
        return cache.cities;
    }

    try {
        const res = await fetch("https://ee.econt.com/services/Nomenclatures/NomenclaturesService.getCities.json");

        if (!res.ok) {
            throw new Error(`Econt API error: ${res.status}`);
        }

        const data = (await res.json()).cities;

        cache.cities = data.map(city => ({
            id: city.id,
            name: `${city.name}, обл. ${city.regionName}`,
        })).sort((a, b) => a.name.localeCompare(b.name));

        cache.lastUpdated = Date.now();
    }
    catch (e) {
        console.error(e.message);
    }
    finally {
        return cache.cities;
    }
}

async function getPigeonCities() {
    const cache = citiesCache.pigeon;

    if (cache.lastUpdated && Date.now() - cache.lastUpdated < CACHE_TTL) {
        return cache.cities;
    }

    try {
        const data = await getAllPigeonPages("https://api-demo.pigeonexpress.com/v1/cities");

        cache.cities = data.map(city => ({
            id: city.id,
            name: `${city.name}, общ. ${city.municipality}, обл. ${city.district}`,
        })).sort((a, b) => a.name.localeCompare(b.name));

        cache.lastUpdated = Date.now();
    }
    catch (e) {
        console.error(e.message);
    }
    finally {
        return cache.cities;
    }
}

async function getAllPigeonPages(endpoint) {
    async function fetchPage(page) {
        const res = await fetch(`${endpoint}?page=${page}&per_page=100`, {
            method: "GET",
            headers: {
                "X-API-Key": pigeonKey,
                "X-API-Secret": pigeonSecret
            }
        });

        if (!res.ok) {
            throw new Error(`Pigeon API error: ${res.status}`);
        }

        return await res.json();
    }

    const firstPage = await fetchPage(1);
    const allData = [...firstPage.data];

    const remainingPages = [];

    for (let page = 2; page <= firstPage.meta.last_page; page++) {
        remainingPages.push(fetchPage(page));
    }

    const responses = await Promise.all(remainingPages);

    for (const response of responses) {
        allData.push(...response.data);
    }

    return allData;
}