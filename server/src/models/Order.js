import { Schema, Types, model } from "mongoose";

const orderSchema = new Schema(
    {
        email: {
            type: String,
            required: [true, "allFields"],
            minLength: [5, "email.short"],
            maxLength: [99, "email.long"],
            match: [/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/, "email.invalid"],
        },
        name: {
            type: String,
            required: [true, "allFields"],
            minLength: [3, "name.short"],
            maxLength: [99, "name.long"],
            match: [/^[a-zа-яА-ЯA-Z0-9\s]+$/, "name.invalid"],
        },
        phone: {
            type: String,
            required: [true, "allFields"],
            match: [/^\+?359[\s]?8\d{2}[\s]?\d{3}[\s]?\d{3}$/, "phone.invalid"]
        },
        courier: {
            type: String,
            required: [true, "allFields"],
            enum: {
                values: ["speedy", "econt"],
                message: "courier.invalid",
            },
        },
        deliveryMethod: {
            type: String,
            required: [true, "allFields"],
            enum: {
                values: ["toAddress", "toOffice"],
                message: "Invalid delivery method",
            },
        },
        town: {
            id: {
                type: Number,
                required: true,
            },
            name: {
                type: String,
                required: true,
            }
        },
        userId: {
            type: Types.ObjectId,
            ref: "User",
            required: true,
        },
        orderData: [{
            _id: false,
            quantity: {
                type: Number,
                required: true,
            },
            product: {
                type: Types.ObjectId,
                ref: "Product",
                required: true,
            }
        }],
        isCompleted: {
            type: Boolean,
            default: false,
        },
        office: {
            _id: false,
            id: {
                type: Number,
            },
            bg: {
                type: String,
            },
            en: {
                type: String,
            },
            address: {
                type: String,
            },
        },
        street: String,
        entrance: String,
        instructions: String
    },
    {
        timestamps: true,
    }
);

const Order = model("Order", orderSchema);
export default Order;