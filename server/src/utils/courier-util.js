export async function getAllOffices() {
    const econt = await getEcontOffices();

    return { econt };
}

async function getEcontOffices() {
    try {
        const res = await fetch("https://ee.econt.com/services/Nomenclatures/NomenclaturesService.getOffices.json");

        if (res.ok) {
            const data = await res.json();
            return data.offices;
        }
    }
    catch (e) {
        console.error(e.message);
    }
}