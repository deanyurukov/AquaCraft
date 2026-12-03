import { useState } from "react";
import { useTranslation } from "react-i18next";

const Filter = ({ el }) => {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div className="filter-item">
            <hr />

            <div onClick={() => setIsOpen(prev => prev = !prev)}>
                <h5>{el.title}</h5>
                <span>{isOpen ? "-" : "+"}</span>
            </div>

            {isOpen && el.options.map(option => (
                <label key={option.value}>
                    <input
                        type="checkbox"
                        value={option.value}
                    />

                    <span>{option.label}</span>
                </label>
            ))}
        </div>
    );
}

const ProductsFilters = () => {
    const { t } = useTranslation();
    const filters = [
        {
            title: t("products.filters.productType.title"),
            name: "type",
            options: [
                { value: "timers", label: t("products.filters.productType.timers") },
                { value: "sprinklers", label: t("products.filters.productType.sprinklers") },
                { value: "valves", label: t("products.filters.productType.valves") },
                { value: "drip", label: t("products.filters.productType.drip") },
                { value: "bundles", label: t("products.filters.productType.bundles") },
                { value: "exclusive", label: t("products.filters.productType.exclusive") },
                { value: "parts", label: t("products.filters.productType.parts") }
            ]
        },
        {
            title: t("products.filters.irrigationMethod.title"),
            name: "irrigationMethods",
            options: [
                { value: "drip", label: t("products.filters.irrigationMethod.drip") },
                { value: "micro", label: t("products.filters.irrigationMethod.micro") },
                { value: "subsurface", label: t("products.filters.irrigationMethod.subsurface") },
                { value: "sprinkler", label: t("products.filters.irrigationMethod.sprinkler") }
            ]
        },
        {
            title: t("products.filters.manufacturer.title"),
            name: "company",
            options: [
                { value: "hunter", label: t("products.filters.manufacturer.hunter") },
                { value: "rainBird", label: t("products.filters.manufacturer.rainBird") },
                { value: "rainSpa", label: t("products.filters.manufacturer.rainSpa") },
                { value: "irritec", label: t("products.filters.manufacturer.irritec") }
            ]
        },
        {
            title: t("products.filters.availability.title"),
            name: "availability",
            options: [
                { value: "inStock", label: t("products.filters.availability.inStock") },
                { value: "outOfStock", label: t("products.filters.availability.outOfStock") }
            ]
        }
    ];

    return (
        <div className="filters">
            <div className="titlebar">
                <h3>{t("products.filters.title")}</h3>
                <button>{t("products.filters.reset")}</button>
            </div>

            {
                filters.map((el, i) => (
                    <Filter key={i} el={el} />
                ))
            }
        </div>
    );
}

export default ProductsFilters;