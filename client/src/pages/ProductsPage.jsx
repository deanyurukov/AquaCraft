import { useTranslation } from "react-i18next";

const ProductsPage = () => {
    const { t } = useTranslation();

    return (
        <div id="products">
            <h1 className="page-title">{t("products.title")}</h1>

            <div className="content">
                
            </div>
        </div>
    );
}

export default ProductsPage;