import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ErrorMessage from "../components/ErrorMessage";
import { useContext, useEffect, useState } from "react";
import { appContext } from "../App";
import UnderConstruction from "../components/UnderConstruction";
import Chatbot from "../components/Chatbot";
import authService from "../services/auth-service";
import productsService from "../services/products-service";
import courierService from "../services/courier-service";

const MainLayout = () => {
    const { error, getErrorAndDisplay } = useContext(appContext);
    const location = useLocation();
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [products, setProducts] = useState(null);
    const [cities, setCities] = useState([]);
    const [offices, setOffices] = useState([]);

    async function getUser() {
        try {
            const [data, error] = (await authService.getUserData());

            if (error) return;

            if (data.isValid) {
                setUser(data.data);
            }
        }
        catch (e) {
            console.error(e);
            getErrorAndDisplay("Loading failed. Please try again later!")
        }
    }

    async function getProducts() {
        try {
            const data = await productsService.getAll();
            setProducts(data);
        }
        catch (e) {
            console.error(e);
            console.error("Loading failed. Please try again later!");
        }
    }

    async function unlikeProduct(id) {
        if (!user) return;

        const [data, error] = await productsService.removeFromFavorites(id);

        if (error) {
            getErrorAndDisplay(error);
            return;
        }

        const index = user.favorites.indexOf(id);

        if (index === -1) return;

        setUser(prev => {
            prev.favorites.splice(index, 1);
            return { ...prev };
        });
    }

    async function likeProduct(id) {
        const [data, error] = await productsService.addToFavorites(id);

        if (error) {
            getErrorAndDisplay(error);
            return;
        }

        const index = user.favorites.indexOf(id);
        if (index !== -1) return;

        setUser(prev => {
            prev.favorites.push(id);
            return { ...prev };
        });
    }

    async function addToCart(id) {
        const [data, error] = await productsService.addToCart(id);

        if (error) {
            getErrorAndDisplay(error);
            return;
        }

        setUser(prev => {
            prev.productsInCart.push({ quantity: 1, product: id });
            return { ...prev };
        });

        navigate("/cart");
    }

    async function getCitiesAndOffices() {
        const cities = await courierService.getAllCities();
        const offices = await courierService.getAllOffices();
        setCities(cities);
        setOffices(offices);
    }

    useEffect(() => {
        getUser();
        getProducts();
        getCitiesAndOffices();
    }, []);

    useEffect(() => {
        if (location.pathname.startsWith("/products") && !location.pathname.endsWith("/details")) return;

        window.scrollTo(0, 0);
    }, [location]);

    if (!products) return;

    return (
        <>
            {error && <ErrorMessage key={error} error={error} />}
            <UnderConstruction />
            <Navbar user={user} products={products} unlikeProduct={unlikeProduct} addToCart={addToCart} setUser={setUser} />
            <Outlet context={{ user, setUser, products, setProducts, unlikeProduct, likeProduct, addToCart, cities, offices }} />
            <Chatbot />
            <Footer />
        </>
    );
}

export default MainLayout;