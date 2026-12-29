import { useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useSearchParams } from "react-router-dom";
import ordersService from "../../services/orders-service";
import ProfileTable from "../../components/ProfileTable";
import { appContext } from "../../App";
import Spinner from "../../components/Spinner";
import SelectInput from "../../components/SelectInput";

const AdminOrdersPage = () => {
    const [orders, setOrders] = useState([]);
    const [displayOrders, setDisplayOrders] = useState([]);
    const [loading, setLoading] = useState(false);
    const { t } = useTranslation();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { getErrorAndDisplay } = useContext(appContext);
    const [filter, setFilter] = useState({
        status: "all",
        courier: "all",
        city: "all"
    });

    async function getOrders() {
        setLoading(true);

        const orders = await ordersService.getAll();
        setOrders(orders);
        setDisplayOrders(orders);

        setLoading(false);
    }

    function onFilterChange(field, value) {
        setFilter(prev => {
            prev[field] = value;
            return { ...prev };
        });
    }

    useEffect(() => {
        getOrders();
    }, []);

    useEffect(() => {
        let tempOrders = [...orders];

        if (filter.status === "completed") {
            tempOrders = tempOrders.filter(order => order.isCompleted === true);
        }

        if (filter.status === "not_completed") {
            tempOrders = tempOrders.filter(order => order.isCompleted === false);
        }

        if (filter.courier !== "all") {
            tempOrders = tempOrders.filter(order => order.courier === filter.courier);
        }

        setDisplayOrders(tempOrders);
        updateURL();
    }, [filter, orders]);

    useEffect(() => {
        const filter = Object.fromEntries(searchParams);

        if (filter.status) {
            setFilter(prev => {
                prev.status = filter.status;
                return { ...prev };
            });
        }

        if (filter.courier) {
            setFilter(prev => {
                prev.courier = filter.courier;
                return { ...prev };
            });
        }
    }, [searchParams, orders]);

    const updateURL = () => {
        const params = new URLSearchParams();

        if (filter.status !== "all") params.set('status', filter.status);
        if (filter.courier !== "all") params.set('courier', filter.courier);

        navigate(`/admin/orders?${params.toString()}`);
    };

    async function completeOrder(order, orderId) {
        if (order.isCompleted) {
            return;
        }

        const [data, error] = await ordersService.completeOrder(orderId);

        if (error) {
            getErrorAndDisplay(error);
            return;
        }

        const indexOfOrder = orders.indexOf(order);
        setOrders(prev => {
            prev[indexOfOrder].isCompleted = true;
            return [...prev];
        });
    }

    if (loading) {
        return <div id="profile-spinner">
            <Spinner />
        </div>;
    }

    return (
        <div id="profile-orders">
            <h6>{t("admin.orders.title")}</h6>

            <div className="filters">
                <SelectInput
                    value={filter.status}
                    onChange={(e) => onFilterChange("status", e.target.value)}
                    options={[
                        { val: "all", text: t("admin.orders.all") },
                        { val: "completed", text: t("admin.orders.completed") },
                        { val: "not_completed", text: t("admin.orders.notCompleted") }
                    ]}
                />

                <SelectInput
                    value={filter.courier} 
                    onChange={(e) => onFilterChange("courier", e.target.value)}
                    options={[
                        { val: "all", text: t("admin.orders.all") },
                        { val: "speedy", text: "Speedy" },
                        { val: "econt", text: "Econt" },
                        { val: "pigeon", text: "Pigeon Express" }
                    ]}
                />
            </div>

            <ProfileTable orders={displayOrders} isAdmin={true} complete={completeOrder} />
        </div>
    )
}

export default AdminOrdersPage;