import { endpoints } from "../api/endpoints.js";

export default {
    getAllCities: async () => {
         try {
            const response = await fetch(endpoints.getAllCities);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            return data;
        }
        catch (err) {
            console.error(err);
        }
    },
    getAllOffices: async () => {
         try {
            const response = await fetch(endpoints.getAllOffices);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            return data;
        }
        catch (err) {
            console.error(err);
        }
    }
};