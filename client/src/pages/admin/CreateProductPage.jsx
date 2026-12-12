import { useContext, useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { appContext } from "../../App";
import productsService from "../../services/products-service";
import AdminProductForm from "../../components/AdminProductForm";

const CreateProductPage = () => {
    const navigate = useNavigate();
    const { getErrorAndDisplay } = useContext(appContext);
    const { setProducts } = useOutletContext();
    const [loading, setLoading] = useState(false);

    async function onSubmit(e) {
        e.preventDefault();
        if (loading) return;
        setLoading(true);

        const formData = new FormData(e.currentTarget);
        const productToAdd = Object.fromEntries(formData);

        productToAdd.supportedMethods = formData.getAll("supportedMethods");

        productToAdd.specs = [];

        for (const [key, value] of Object.entries(productToAdd)) {
            if (key.startsWith("specs.")) {
                productToAdd.specs.push({
                    name: key.split(".")[1],
                    value
                });

                delete productToAdd[key];
            }
        }

        const [data, error] = await productsService.addOne(productToAdd);

        if (error) {
            getErrorAndDisplay(error);
            setLoading(false);
            return;
        }

        setProducts(prev => {
            prev.push(data.data);
            return [...prev];
        });

        getErrorAndDisplay(data.message);
        navigate("/products");
        setLoading(false);
    }

    return (
        <AdminProductForm method={"create"} onSubmit={onSubmit} loading={loading} />
    );
}

export default CreateProductPage;