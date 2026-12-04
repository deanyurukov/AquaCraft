import { useTranslation } from "react-i18next";
import ProductsFilters from "../components/ProductsFilters";
import ProductsCatalog from "../components/ProductsCatalog";
import { useOutletContext } from "react-router-dom";

const ProductsPage = () => {
    const { t } = useTranslation();
    const { products, setProducts } = useOutletContext();

    return (
        <div id="products">
            <h1 className="page-title">{t("products.title")}</h1>

            <div className="content">
                <ProductsFilters />
                <ProductsCatalog products={products} />
            </div>
        </div>
    );
}

export default ProductsPage;