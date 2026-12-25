import { endpoints } from "../api/endpoints.js";

export default {
    getLocations: async () => {
         try {
            const response = await fetch(endpoints.getLocations);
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