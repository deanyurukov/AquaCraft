import { useTranslation } from "react-i18next";
import productsService from "../services/products-service";
import { useContext } from "react";
import { appContext } from "../App";

const AdminProduct = ({ product, changeStock }) => {
    const { t } = useTranslation();
    const { getErrorAndDisplay } = useContext(appContext);

    const onSubmit = async (formData) => {
        const { changed_stock } = Object.fromEntries(formData);

        if (changed_stock === "") {
            getErrorAndDisplay("allFields");
            return;
        }

        if (confirm(t("admin.products.confirm"))) {
            if (Number(changed_stock) === 0) return;
            const [data, error] = await productsService.changeInStock(product._id, changed_stock);

            if (data) {
                changeStock(product._id, changed_stock);
            }
        }
    }

    return (
        <div>
            <h4>{product.title}</h4>
            <p>{t("admin.products.stock")}: {product.inStock}</p>

            <form action={onSubmit}>
                <input className="item" type="number" name="changed_stock" id="addedStock" />
                <button className="primary link">{t("admin.products.change")}</button>
            </form>
        </div>
    );
}

export default AdminProduct;