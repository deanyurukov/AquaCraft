import { useTranslation } from "react-i18next";
import ProductsFilters from "../components/ProductsFilters";
import ProductsCatalog from "../components/ProductsCatalog";

const ProductsPage = () => {
    const { t } = useTranslation();

    return (
        <div id="products">
            <h1 className="page-title">{t("products.title")}</h1>

            <div className="content">
                <ProductsFilters />

                <ProductsCatalog />
            </div>
        </div>
    );
}

export default ProductsPage;