import { speedyUsername, speedyPassword } from "../config.js";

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
    },
};

export async function getAllOffices() {
    const speedy = await getSpeedyOffices();
    const econt = await getEcontOffices();
    const pigeon = await getPigeonOffices();

    return { speedy, econt, pigeon };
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
            id: office.id.toString(),
            name: office.name,
            address: office.address.fullAddressString,
        }));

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
            id: office.id.toString(),
            name: office.name.trim(),
            address: office.address.fullAddress.trim(),
        }));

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
        const res = await fetch("https://ee.econt.com/services/Nomenclatures/NomenclaturesService.getOffices.json");

        if (!res.ok) {
            throw new Error(`Pigeon Express API error: ${res.status}`);
        }

        const data = (await res.json()).offices;

        cache.offices = data.map(office => ({
            id: office.id.toString(),
            name: office.name,
            address: office.address.fullAddress,
        }));

        cache.lastUpdated = Date.now();
    }
    catch (e) {
        console.error(e.message);
    }
    finally {
        return cache.offices;
    }
}