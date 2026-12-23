import express from "express";
import { getAllCities, getAllOffices } from "../utils/courier-util.js";

const router = express.Router();

router.get("/getOffices", async (req, res) => {
    const offices = await getAllOffices();
    res.send(offices);
});

router.get("/getCities", async (req, res) => {
    const cities = await getAllCities();
    res.send(cities);
});

export default router;