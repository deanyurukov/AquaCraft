import { useTranslation } from "react-i18next";
import SelectInput from "./SelectInput";
import { Link, useNavigate, useOutletContext, useSearchParams } from "react-router-dom";
import { changeImage } from "../services/helpers.js";
import Pagination from "../components/Pagination";
import { productSpecIcons, productSpecsData } from "../data/specs-data.js";
import { useEffect, useState } from "react";

const ProductCard = ({ product }) => {
    const { t } = useTranslation();
    const { user, likeProduct, unlikeProduct, addToCart } = useOutletContext();
    const navigate = useNavigate();

    const getSpecValue = (spec, value) => {
        if (spec.options) {
            const option = spec.options.find(option => option.val === value);
            return option ? t(option.text) : value;
        }

        return value;
    };

    return (
        <div className="product" onClick={() => navigate(`/products/${product._id}/details`)}>
            <div onClick={(e) => e.stopPropagation()} className="labels">
                {product?.inStock > 10 && <p>{t("details.inStock")}</p>}
                {product?.inStock <= 0 && <p className="no-stock">{t("details.noStock")}</p>}
                {(product?.inStock > 0 && product?.inStock <= 10) && <p className="low-stock">{t("details.lowStock")}</p>}

                {
                    user?.favorites.includes(product._id) ?
                        <i onClick={() => {
                            unlikeProduct(product._id)
                        }} className="fa-solid fa-heart fill"></i> :
                        <i onClick={() => {
                            likeProduct(product._id)
                        }} className="fa-regular fa-heart"></i>
                }
            </div>

            <img onError={changeImage} src={product.images[0]} alt={product.title} />

            <div className="product-content">
                <h6>
                    {product.company}
                    <span>·</span>
                    {t(`products.filters.productType.${product.type}`)}
                </h6>

                <h5>{product.title}</h5>
                <p className="desc">{product.description}</p>

                <div className="specs">
                    {
                        product.specs &&
                        product.specs.map((spec, i) => {
                            const config = productSpecsData[product.type].find(
                                item => item.name === spec.name
                            );

                            return (
                                <>
                                    <div key={spec.name} className="spec">
                                        <i className={productSpecIcons[product.type][i]}></i>
                                        <h5>{t(`products.specs.${product.type}.${i}`)}</h5>
                                        <p>{getSpecValue(config, spec.value)} {config.unit && ` ${config.unit.startsWith("products.") ? t(config.unit) : config.unit}`}</p>
                                    </div>

                                    {i !== product.specs.length - 1 && <hr />}
                                </>
                            );
                        })
                    }
                </div>

                <p className="price">€{(product.price).toFixed(2)}</p>

                <div className="buttons">
                    <Link className="link tertiary">{t(`products.view`)}</Link>
                    <button onClick={(e) => {
                        e.stopPropagation(); addToCart(product._id)
                    }} className="link primary">{t(`products.buy`)}</button>
                </div>
            </div>
        </div>
    );
}

const ProductsCatalog = () => {
    const { t } = useTranslation();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { products, setProducts } = useOutletContext();
    const [displayProducts, setDisplayProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState("created_at");

    const sortOptions = [
        { val: "created_at", text: t("products.sort-by.latest") },
        { val: "name_asc", text: t("products.sort-by.name-asc") },
        { val: "name_desc", text: t("products.sort-by.name-desc") },
        { val: "price_asc", text: `${t("products.sort-by.price-asc")} ⬆️` },
        { val: "price_desc", text: `${t("products.sort-by.price-desc")} ⬇️` }
    ];

    const updateURL = () => {
        const params = new URLSearchParams();

        if (sortBy !== "created_at") params.set('sortBy', sortBy);
        if (search !== "") params.set('search', search);

        navigate(`/products?${params.toString()}`);
    };

    useEffect(() => {
        const filter = Object.fromEntries(searchParams);

        if (filter.search) {
            setSearch(filter.search);
        }
    }, [searchParams, products]);

    useEffect(() => {
        let temp = [...products];

        if (search !== "") {
            temp = temp.filter(product => product.title.toLowerCase().includes(search));
        }

        if (sortBy === "price_asc") {
            temp.sort((a, b) => a.price - b.price);
        }

        if (sortBy === "price_desc") {
            temp.sort((a, b) => b.price - a.price);
        }

        if (sortBy === "name_asc") {
            temp.sort((a, b) => a.title.localeCompare(b.title));
        }

        if (sortBy === "name_desc") {
            temp.sort((a, b) => b.title.localeCompare(a.title));
        }

        if (sortBy === "created_at") {
            temp.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        }

        setDisplayProducts(temp);
    }, [search, sortBy, products]);

    useEffect(() => {
        updateURL();
    }, [displayProducts]);

    return (
        <div className="products-wrapper">
            <div className="search">
                <span>
                    <i className="fa-solid fa-magnifying-glass"></i>
                    <input value={search} onChange={(e) => setSearch((e.target.value).trim())} type="text" name="search" id="search" placeholder={`${t("admin.editAll.search")}...`} />
                </span>

                <SelectInput options={sortOptions} onChange={(e) => setSortBy(e.target.value)} />
            </div>

            <hr />

            {
                displayProducts.length === 0 ? <p className="empty">{t("products.empty")}</p> :
                    <>
                        <div className="stats">
                            <h4><strong>{displayProducts.length}</strong> {t("products.title").toLowerCase()}</h4>
                            <p>{t("products.stats.page")} 1 {t("products.stats.of")} 2</p>
                        </div>

                        <hr></hr>

                        <div className="products">
                            {
                                displayProducts.map((el, i) => (
                                    <ProductCard key={i} product={el} />
                                ))
                            }
                        </div>

                        <Pagination />
                    </>
            }
        </div>
    );
}

export default ProductsCatalog;