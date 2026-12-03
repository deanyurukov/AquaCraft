import { useTranslation } from "react-i18next";

const ProductsCatalog = () => {
    const { t } = useTranslation();

    return (
        <div className="products-wrapper">
            <div className="search">
                <select id="sortBy">
                    <option value="created_at">{t("products.sort-by.latest")}</option>
                    <option value="name_asc">{t("products.sort-by.name-asc")}</option>
                    <option value="name_desc">{t("products.sort-by.name-desc")}</option>
                    <option value="price_asc">{t("products.sort-by.price-asc")} ⬆️</option>
                    <option value="price_desc">{t("products.sort-by.price-desc")} ⬇️</option>
                </select>

                <span>
                    <i className="fa-solid fa-magnifying-glass"></i>
                    <input type="text" name="search" id="search" placeholder={`${t("admin.editAll.search")}...`} />
                </span>
            </div>
            
            <hr />

            <div className="stats">
                <h4><span>7</span> {t("products.title").toLowerCase()}</h4>
                <p>{t("products.stats.page")} 1 {t("products.stats.of")} 2</p>
            </div>

            <hr></hr>

            
        </div>
    );
}

export default ProductsCatalog;