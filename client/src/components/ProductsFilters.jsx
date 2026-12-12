import { useState } from "react";
import { useTranslation } from "react-i18next";

const Filter = ({ el, filters, setFilters }) => {
    const [isOpen, setIsOpen] = useState(() => window.innerWidth > 900);

    function handleChange(clickedValue) {
        setFilters(prev => {
            const selected = prev[el.name];
            const updated = selected.includes(clickedValue)
                ? selected.filter(value => value !== clickedValue)
                : [...selected, clickedValue];

            return { ...prev, [el.name]: updated };
        });
    }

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
                        onChange={() => handleChange(option.value)}
                        checked={filters[el.name].includes(option.value)}
                    />

                    <span>{option.label}</span>
                </label>
            ))}
        </div>
    );
}

const ProductsFilters = ({ filters, setFilters }) => {
    const { t } = useTranslation();
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    const filterTitles = [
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
    const filterCount = Object.values(filters).reduce((total, values) => total + values.length, 0);

    function resetFilters() {
        setFilters({
            type: [],
            irrigationMethods: [],
            company: [],
            availability: []
        });
    }

    return (
        <div className="filters">
            <div className={`responsive-bar ${isFilterOpen ? "open" : ""}`} onClick={() => setIsFilterOpen(prev => prev = !prev)}>
                <div>
                    <span>
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"></path></svg>
                    </span>

                    <p>
                        {filterCount > 0
                            ? <>{filterCount} {t("products.filters.activeFilters")}</>
                            : t("products.filters.empty")}
                    </p>
                </div>

                <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 8 5 5 5-5"></path></svg>
            </div>

            <div className={`filter-content ${isFilterOpen ? "open" : ""}`}>
                <div className="titlebar">
                    <h3>{t("products.filters.title")}</h3>
                    {filterCount > 0 && <button onClick={resetFilters}>{t("products.filters.reset")}</button>}
                </div>

                {filterTitles.map((el, i) => (
                    <Filter key={i} el={el} filters={filters} setFilters={setFilters} />
                ))}
            </div>
        </div>
    );
}

export default ProductsFilters;