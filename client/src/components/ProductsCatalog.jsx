import { useTranslation } from "react-i18next";
import SelectInput from "./SelectInput";

const ProductsCatalog = () => {
    const { t } = useTranslation();

    const sortOptions = [
        { val: "created_at", text: t("products.sort-by.latest") },
        { val: "name_asc", text: t("products.sort-by.name-asc") },
        { val: "name_desc", text: t("products.sort-by.name-desc") },
        { val: "price_asc", text: `${t("products.sort-by.price-asc")} ⬆️` },
        { val: "price_desc", text: `${t("products.sort-by.price-desc")} ⬇️` }
    ];

    return (
        <div className="products-wrapper">
            <div className="search">
                <span>
                    <i className="fa-solid fa-magnifying-glass"></i>
                    <input type="text" name="search" id="search" placeholder={`${t("admin.editAll.search")}...`} />
                </span>

                <SelectInput options={sortOptions} />
            </div>

            <hr />

            <div className="stats">
                <h4><strong>7</strong> {t("products.title").toLowerCase()}</h4>
                <p>{t("products.stats.page")} 1 {t("products.stats.of")} 2</p>
            </div>

            <hr></hr>


        </div>
    );
}

export default ProductsCatalog;