import { Schema, model } from "mongoose";

const productSchema = new Schema(
    {
        title: {
            type: String,
            required: [true, "allFields"]
        },
        images: {
            type: [String],
            required: [true, "allFields"],
            validate: [
                {
                    validator: function (arr) {
                        return arr.length <= 4;
                    },
                    message: "image.exceeds",
                },
                {
                    validator: function (arr) {
                        return arr.every(url => /^https?:\/\/[^\s]+$/.test(url));
                    },
                    message: "image.invalid",
                },
            ],
        },
        description: {
            type: String,
            required: [true, "allFields"],
            minLength: [10, "description.short"]
        },
        price: {
            type: Number,
            required: [true, "allFields"],
            min: [0, "price.low"],
        },
        inStock: {
            type: Number,
            required: [true, "allFields"],
        },
        company: {
            type: String,
            required: [true, "allFields"],
            enum: [
                "hunter",
                "rainBird",
                "rainSpa",
                "irritec"
            ]
        },
        type: {
            type: String,
            required: [true, "allFields"],
            enum: [
                "timers",
                "sprinklers",
                "valves",
                "drip",
                "bundles",
                "exclusive",
                "parts"
            ]
        },
        typeDetails: {
            type: String,
            required: [true, "allFields"],
        },
        supportedMethods: {
            type: [{
                type: String,
                enum: [
                    "drip",
                    "micro",
                    "subsurface",
                    "sprinkler"
                ]
            }],
            required: false,
            default: [],
        },
        specs: {
            controlZones: Number,
            startTimes: Number,
            connectivity: {
                type: String,
                enum: ["wired", "wifi", "bluetooth", "wifi-bluetooth"]
            },

            sprayPattern: {
                type: String,
                enum: ["circular", "rectangular", "adjustable"]
            },
            throwRange: Number,
            flowRate: Number,

            connectionSize: {
                type: String,
                enum: ["1/2", "3/4", "1", "1-1/2", "2"]
            },
            workingPressure: Number,
            maximumFlow: Number,

            emitterFlow: Number,
            emitterSpacing: Number,
            operatingPressure: Number,

            coverageArea: Number,
            includedComponents: String,
            installationLevel: {
                type: String,
                enum: ["beginner", "intermediate", "advanced"]
            },

            keyTechnology: String,
            systemCompatibility: String,
            warranty: Number,

            fittingSize: {
                type: String,
                enum: ["1/2", "3/4", "1", "1-1/2", "2"]
            },
            material: {
                type: String,
                enum: ["pvc", "pp", "pe", "brass", "stainless-steel"]
            },
            compatibleSystems: String
        }
    },
    {
        timestamps: true
    }
);

const Product = model("Product", productSchema);
export default Product;