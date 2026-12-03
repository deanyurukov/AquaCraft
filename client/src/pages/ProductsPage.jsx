import { useTranslation } from "react-i18next";
import ProductsFilters from "../components/ProductsFilters";

const ProductsPage = () => {
    const { t } = useTranslation();

    return (
        <div id="products">
            <h1 className="page-title">{t("products.title")}</h1>

            <div className="content">
                <ProductsFilters />

                <div className="products">
                    <div style={{ height: "50vh" }}>huf</div>
                </div>
            </div>
        </div>
    );
}

export default ProductsPage;