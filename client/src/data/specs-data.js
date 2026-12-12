export const productSpecsData = {
    timers: [
        { name: "controlZones", key: "products.specs.timers.0", type: "number" },
        { name: "startTimes", key: "products.specs.timers.1", type: "number" },
        {
            name: "connectivity",
            key: "products.specs.timers.2",
            type: "select",
            options: [
                { val: "wired", text: "products.specs.options.connectivity.0" },
                { val: "wifi", text: "products.specs.options.connectivity.1" },
                { val: "bluetooth", text: "products.specs.options.connectivity.2" },
                { val: "wifi-bluetooth", text: "products.specs.options.connectivity.3" }
            ]
        }
    ],

    sprinklers: [
        {
            name: "sprayPattern",
            key: "products.specs.sprinklers.0",
            type: "select",
            options: [
                { val: "circular", text: "products.specs.options.sprayPattern.0" },
                { val: "rectangular", text: "products.specs.options.sprayPattern.1" },
                { val: "adjustable", text: "products.specs.options.sprayPattern.2" }
            ]
        },
        { name: "throwRange", key: "products.specs.sprinklers.1", type: "number", unit: "m" },
        { name: "flowRate", key: "products.specs.sprinklers.2", type: "number", unit: "m³/h" }
    ],

    valves: [
        {
            name: "connectionSize",
            key: "products.specs.valves.0",
            type: "select",
            options: [
                { val: "1/2", text: "products.specs.options.connectionSize.0" },
                { val: "3/4", text: "products.specs.options.connectionSize.1" },
                { val: "1", text: "products.specs.options.connectionSize.2" },
                { val: "1-1/2", text: "products.specs.options.connectionSize.3" },
                { val: "2", text: "products.specs.options.connectionSize.4" }
            ]
        },
        { name: "workingPressure", key: "products.specs.valves.1", type: "number", unit: "products.specs.units.bar" },
        { name: "maximumFlow", key: "products.specs.valves.2", type: "number", unit: "m³/h" }
    ],

    drip: [
        { name: "emitterFlow", key: "products.specs.drip.0", type: "number", unit: "l/h" },
        { name: "emitterSpacing", key: "products.specs.drip.1", type: "number", unit: "cm" },
        { name: "operatingPressure", key: "products.specs.drip.2", type: "number", unit: "bar" }
    ],

    bundles: [
        { name: "coverageArea", key: "products.specs.bundles.0", type: "number", unit: "m²" },
        { name: "includedComponents", key: "products.specs.bundles.1", type: "text" },
        {
            name: "installationLevel",
            key: "products.specs.bundles.2",
            type: "select",
            options: [
                { val: "beginner", text: "products.specs.options.installationLevel.0" },
                { val: "intermediate", text: "products.specs.options.installationLevel.1" },
                { val: "advanced", text: "products.specs.options.installationLevel.2" }
            ]
        }
    ],

    exclusive: [
        { name: "keyTechnology", key: "products.specs.exclusive.0", type: "text" },
        { name: "systemCompatibility", key: "products.specs.exclusive.1", type: "text" },
        { name: "warranty", key: "products.specs.exclusive.2", type: "number", unit: "products.specs.units.years" }
    ],

    parts: [
        {
            name: "fittingSize",
            key: "products.specs.parts.0",
            type: "select",
            options: [
                { val: "1/2", text: "products.specs.options.connectionSize.0" },
                { val: "3/4", text: "products.specs.options.connectionSize.1" },
                { val: "1", text: "products.specs.options.connectionSize.2" },
                { val: "1-1/2", text: "products.specs.options.connectionSize.3" },
                { val: "2", text: "products.specs.options.connectionSize.4" }
            ]
        },
        {
            name: "material",
            key: "products.specs.parts.1",
            type: "select",
            options: [
                { val: "pvc", text: "products.specs.options.material.0" },
                { val: "pp", text: "products.specs.options.material.1" },
                { val: "pe", text: "products.specs.options.material.2" },
                { val: "brass", text: "products.specs.options.material.3" },
                { val: "stainless-steel", text: "products.specs.options.material.4" }
            ]
        },
        { name: "compatibleSystems", key: "products.specs.parts.2", type: "text" }
    ]
};

export const productSpecIcons = {
    timers: [
        "fa-solid fa-table-cells-large", // controlZones
        "fa-solid fa-clock",             // startTimes
        "fa-solid fa-wifi"               // connectivity
    ],
    sprinklers: [
        "fa-solid fa-shower",            // sprayPattern
        "fa-solid fa-arrows-left-right", // throwRange
        "fa-solid fa-water"              // flowRate
    ],
    valves: [
        "fa-solid fa-plug",              // connectionSize
        "fa-solid fa-gauge",             // workingPressure
        "fa-solid fa-faucet-drip"        // maximumFlow
    ],
    drip: [
        "fa-solid fa-droplet",           // emitterFlow
        "fa-solid fa-ruler-horizontal",  // emitterSpacing
        "fa-solid fa-gauge-high"         // operatingPressure
    ],
    bundles: [
        "fa-solid fa-vector-square",     // coverageArea
        "fa-solid fa-box-open",          // includedComponents
        "fa-solid fa-screwdriver-wrench" // installationLevel
    ],
    exclusive: [
        "fa-solid fa-microchip",         // keyTechnology
        "fa-solid fa-puzzle-piece",      // systemCompatibility
        "fa-solid fa-shield-halved"      // warranty
    ],
    parts: [
        "fa-solid fa-ruler-combined",    // fittingSize
        "fa-solid fa-layer-group",       // material
        "fa-solid fa-link"               // compatibleSystems
    ]
};