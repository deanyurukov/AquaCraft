import express from "express";
import { getAllOffices } from "../utils/courier-util.js";

const router = express.Router();

router.get("/getOffices", async (req, res) => {
    const offices = await getAllOffices();
    res.send({offices: offices.econt});
});

export default router;