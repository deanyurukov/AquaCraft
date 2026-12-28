import { useContext, useEffect, useState } from "react";
import { appContext } from "../App";
import { useNavigate, useOutletContext } from "react-router-dom";
import productsService from "../services/products-service.js";
import Input from "../components/Input";
import CheckoutProduct from "../components/CheckoutProduct";
import Spinner from "../components/Spinner.jsx";
import ordersService from "../services/orders-service.js";
import { calculateTotalPrice } from "../services/helpers.js";
import { useTranslation } from "react-i18next";
import emailConfig from "../configs/email-config.js";
import SelectInput from "../components/SelectInput.jsx";
import SearchableSelect from "../components/SearchableSelect.jsx";
import PhoneInput, { isPossiblePhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";

const DeliveryWayOption = ({ isSelected, iconClass, title, desc, ...props }) => {
    return (
        <div className={`delivery-option ${isSelected && "selected"}`} {...props}>
            <i className={iconClass}></i>

            <div>
                <h5>{title}</h5>
                <p>{desc}</p>
            </div>
        </div>
    );
}

const CheckoutPage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [submitLoading, setSubmitLoading] = useState(false);
    const { getErrorAndDisplay } = useContext(appContext);
    const [totalPrice, setTotalPrice] = useState(0);
    const [userEmail, setUserEmail] = useState("");
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const { user, setUser, locations } = useOutletContext();
    const [isAddressDelivery, setAddressDelivery] = useState(true);
    const [selectedCourier, setSelectedCourier] = useState("speedy");
    const [cities, setCities] = useState([]);
    const [selectedCity, setSelectedCity] = useState(null);
    const [offices, setOffices] = useState([]);
    const [selectedOffice, setSelectedOffice] = useState(null);
    const [phone, setPhone] = useState("");

    async function fetchProducts() {
        setLoading(true);
        const products = await productsService.getAllByUserId();

        if (products.length === 0) {
            navigate("/products");
        }

        setProducts(products);
        setLoading(false);
    }

    async function getUserEmail() {
        setUserEmail(user.email);
    }

    useEffect(() => {
        getUserEmail();
        fetchProducts();
    }, []);

    useEffect(() => {
        const combined = calculateTotalPrice(products);
        setTotalPrice(combined);
    }, [products]);

    useEffect(() => {
        if (!locations) return;
        
        const cityValue = isAddressDelivery ? "addressCities" : "officeCities";

        if (!locations[cityValue]) return;

        const cities = locations[cityValue][selectedCourier];
        setCities(cities);
        setSelectedCity(cities.length > 0
            ? { value: cities[0].id, label: cities[0].name }
            : null
        );
    }, [locations, isAddressDelivery, selectedCourier]);

    useEffect(() => {
        if (selectedCity) {
            const offices = locations.offices[selectedCourier].filter(office => office.city.name === selectedCity.label);
            setOffices(offices);
            setSelectedOffice(offices.length > 0
                ? { value: offices[0].id, label: offices[0][i18n.language] }
                : null
            )
        }
    }, [selectedCity, i18n.language]);

    async function onSubmit(e) {
        e.preventDefault();
        if (submitLoading) return;
        setSubmitLoading(true);

        try {
            if (!phone || !isPossiblePhoneNumber(phone)) {
                getErrorAndDisplay("phone.invalid");
                return;
            }

            const formData = Object.fromEntries(new FormData(e.target.closest(".content").querySelector("form")));

            const requestBody = {
                name: formData.name.trim(),
                phone,
                email: formData.email.trim(),
                deliveryMethod: isAddressDelivery ? "toAddress" : "toOffice",
                courier: selectedCourier,
                town: cities.find(c => c.id === selectedCity.value)
            }

            if (requestBody.deliveryMethod === "toAddress") {
                requestBody.street = formData.street.trim();
                requestBody.entrance = formData.entrance.trim();
                requestBody.instructions = formData.instructions.trim();
            }
            else {
                requestBody.office = offices.find(o => o.id === selectedOffice.value);
            }

            const [data, error] = await ordersService.addOrder(requestBody);

            if (error) {
                getErrorAndDisplay(error);
                setSubmitLoading(false);
                return;
            }

            getErrorAndDisplay(data.message);
            setUser(prev => {
                prev.productsInCart = [];
                return { ...prev };
            });
            setProducts([]);
            navigate(`/profile/order/${data.data._id}/details`);

            // emailjs.send(emailConfig.supportService, emailConfig.orderTemplate, data.data);
        }
        catch (error) {
            console.error(error);
        }
        finally {
            setSubmitLoading(false);
        }
    }

    if (loading || !cities) {
        return <Spinner />;
    }

    return (
        <div id="checkout">
            <h1 className="page-title">{t("checkout.title")}</h1>

            <div className="content">
                <div className="left">
                    <h2>{t("checkout.details")}</h2>
                    <form>
                        <Input label={`${t("checkout.name")}*`} name={"name"} />
                        <Input label={`${t("checkout.email")}*`} name={"email"} type={"email"} value={userEmail} />

                        <div>
                            <label>{t("checkout.phone")}*</label>
                            <PhoneInput
                                defaultCountry="BG"
                                international
                                withCountryCallingCode
                                countryCallingCodeEditable={false}
                                value={phone}
                                onChange={setPhone}
                            />
                        </div>

                        <div className="deliveries">
                            <DeliveryWayOption onClick={() => setAddressDelivery(true)} isSelected={isAddressDelivery} iconClass="fa-solid fa-house" title={t("checkout.toAddress")} desc={t("checkout.addressDescription")} />
                            <DeliveryWayOption onClick={() => setAddressDelivery(false)} isSelected={!isAddressDelivery} iconClass="fa-solid fa-truck" title={t("checkout.toOffice")} desc={t("checkout.officeDescription")} />
                        </div>

                        <div>
                            <label>{t("checkout.courier")}*</label>
                            <SelectInput onChange={(e) => setSelectedCourier(e.target.value)} value={selectedCourier} name={"courier"} options={[{ text: "Speedy", val: "speedy" }, { text: "Econt", val: "econt" }, { text: "Pigeon Express", val: "pigeon" }]} />
                        </div>

                        <div>
                            <label>{t("checkout.city")}*</label>
                            <SearchableSelect
                                value={selectedCity}
                                onChange={setSelectedCity}
                                name="town"
                                options={cities.map(city => ({
                                    value: city.id,
                                    label: city.name
                                }))}
                            />
                        </div>

                        {
                            isAddressDelivery &&
                            <>
                                <Input label={`${t("checkout.street")}*`} name={"street"} type={"text"} />
                                <Input label={`${t("checkout.entranceFloorApartment")}*`} name={"entrance"} type={"text"} />
                                <div className="form-item">
                                    <label htmlFor="instructions">{t("checkout.instructions")}</label>
                                    <textarea className="item" name="instructions" id="instructions"></textarea>
                                </div>
                            </>
                        }

                        {
                            !isAddressDelivery &&
                            <div>
                                <label>{t("checkout.office")}*</label>
                                <SearchableSelect
                                    value={selectedOffice}
                                    onChange={setSelectedOffice}
                                    name="office"
                                    options={offices.map(office => ({
                                        value: office.id,
                                        label: office[i18n.language]
                                    }))}
                                />
                            </div>
                        }
                    </form>
                </div>

                <div className="right">
                    <div className="titlebar">
                        <h4>{t("checkout.product")}</h4>
                        <h4>{t("checkout.price")}</h4>
                    </div>
                    <div className="products">
                        {
                            products.length > 0 &&
                            products.map(product => (
                                <CheckoutProduct product={product} key={product.product._id} />
                            ))
                        }
                    </div>

                    <hr />

                    <div className="total">
                        <h5>{t("checkout.total")}</h5>
                        <h5>€{totalPrice.toFixed(2)}</h5>
                    </div>

                    {/* <button onClick={onSubmit} disabled={submitLoading} className="link primary" type="submit">{submitLoading ? t("common.loading") : t("checkout.finish")}</button> */}
                    <button onClick={onSubmit} disabled={true} className="link primary" type="submit">{submitLoading ? t("common.loading") : t("checkout.finish")}</button>
                </div>
            </div>
        </div>
    )
}

export default CheckoutPage;