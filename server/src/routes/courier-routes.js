import express from "express";
import { getCheckoutLocations } from "../utils/courier-util.js";

const router = express.Router();

router.get("/getLocations", async (req, res) => {
    const locations = await getCheckoutLocations();
    res.send(locations);
});

export default router;