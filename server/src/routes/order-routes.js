import express from 'express';
import Order from '../models/Order.js';
import { isUserValid } from '../utils/auth-util.js';
import User from '../models/User.js';
import { getErrorMessage } from '../utils/error-util.js';
import Product from '../models/Product.js';
import { getCheckoutLocations } from '../utils/courier-util.js';

const router = express.Router();

router.post("/add", async (req, res) => {
    // return res.status(307).send({ message: "endpoint not available for now." });

    const [isValid, message, data] = await isUserValid(req.headers["x-authorization"]);
    const { name, town, phone, email, courier, deliveryMethod, ...additional } = req.body;

    if (isValid) {
        if (name === "" || town.id === undefined || phone === "" || email === "" || courier === "" || deliveryMethod === "") {
            return res.status(400).send({ message: 'allFields' });
        }

        if (deliveryMethod === "toAddress") {
            if (additional.street === "" || additional.entrance === "") {
                return res.status(400).send({ message: 'allFields' });
            }
        }
        else {
            if (additional.office.id === undefined) {
                return res.status(400).send({ message: "allFields" });
            }
        }

        const locations = await getCheckoutLocations();

        const isValidCity = deliveryMethod === "toAddress"
            ? locations.addressCities[courier].some(city => city.id === town.id)
            : locations.officeCities[courier].some(city => city.id === town.id);

        if (!isValidCity) {
            return res.status(400).send({ message: "Provided town is invalid." });
        }

        if (deliveryMethod === "toOffice") {
            const isValidOffice = locations.offices[courier].some(office =>
                office.id === req.body.office.id &&
                office.city.id === town.id
            );

            if (!isValidOffice) {
                return res.status(400).send({ message: "Provided office is invalid." });
            }

            delete additional.office.city;
        }

        const user = await User.findOne({ email: data.email });

        if (user.productsInCart.length === 0) {
            return res.status(403).send({ message: "emptyCart" });
        }

        const order = {
            name,
            phone,
            email,
            deliveryMethod,
            courier,
            town,
            userId: user._id,
            orderData: [],
            ...additional
        };

        let orderDays = 1;

        for (const productData of user.productsInCart) {
            order.orderData.push(productData);
            const product = await Product.findById(productData.product._id);
            product.inStock -= productData.quantity;

            if (product.inStock < 0) {
                orderDays += 2;
            }

            await product.save();
        }

        let orderData = {};

        try {
            orderData = await Order.create(order);
            orderData = orderData.toObject();
            orderData.orderDays = orderDays;
        }
        catch (err) {
            console.error(err);
            return res.status(400).send({ message: getErrorMessage(err) });
        }

        user.productsInCart = [];
        await user.save();

        return res.status(201).send({ message: "orderSuccess", data: orderData });
    }
    else {
        return res.status(401).send({ message });
    }
});

router.get('/getByUser', async (req, res) => {
    const [isValid, message, data] = await isUserValid(req.headers["x-authorization"]);

    if (isValid) {
        const user = await User.findOne({ email: data.email });

        try {
            const userOrders = await Order.find({ userId: user._id }).sort("-createdAt").populate("orderData.product");
            return res.status(201).send({ message: "Found orders!", data: userOrders });
        }
        catch (err) {
            console.error(err);
            return res.status(400).send({ message: getErrorMessage(err) });
        }
    }
    else {
        return res.status(401).send({ message });
    }
});

router.get("/:id", async (req, res) => {
    const [isValid, message, data] = await isUserValid(req.headers["x-authorization"]);

    if (isValid) {
        const id = req.params.id;

        try {
            const user = await User.findOne({ email: data.email });
            const order = await Order.findOne({ _id: id }).populate("orderData.product").lean();

            if (!user || !order) {
                return res.status(404).json({ message: "User or order not found." });
            }

            if (!data.isAdmin && !user._id.equals(order.userId)) {
                return res.status(403).json({ message: "User is trying to access other people's orders." })
            }

            return res.status(201).send({ message: "Found order data!", data: order });
        }
        catch (err) {
            console.error(err);
            return res.status(400).send({ message: getErrorMessage(err) });
        }
    }
    else {
        return res.status(401).send({ message });
    }
});

export default router;