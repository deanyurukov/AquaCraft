import { useTranslation } from "react-i18next";
import ProductsFilters from "../components/ProductsFilters";
import ProductsCatalog from "../components/ProductsCatalog";
import { useState } from "react";

const ProductsPage = () => {
    const { t } = useTranslation();
    const [filters, setFilters] = useState({
        type: [],
        irrigationMethods: [],
        company: [],
        availability: []
    });

    return (
        <div id="products">
            <h1 className="page-title">{t("products.title")}</h1>

            <div className="content">
                <ProductsFilters filters={filters} setFilters={setFilters} />
                <ProductsCatalog filters={filters} />
            </div>
        </div>
    );
}

export default ProductsPage;