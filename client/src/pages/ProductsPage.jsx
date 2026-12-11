import { useTranslation } from "react-i18next";
import ProductsFilters from "../components/ProductsFilters";
import ProductsCatalog from "../components/ProductsCatalog";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";

const ProductsPage = () => {
    const { t } = useTranslation();
    const [searchParams] = useSearchParams();
    const [filters, setFilters] = useState({
        type: searchParams.get("type")?.split(",") || [],
        irrigationMethods: searchParams.get("irrigationMethods")?.split(",") || [],
        company: searchParams.get("company")?.split(",") || [],
        availability: searchParams.get("availability")?.split(",") || []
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