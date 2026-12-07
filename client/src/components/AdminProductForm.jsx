import { useTranslation } from "react-i18next";
import Input from "./Input";
import CreateImage from "./CreateImage";
import CreateSelect from "./CreateSelect";
import { useEffect, useState } from "react";
import { productSpecsData } from "../data/specs-data";
import SelectInput from "./SelectInput";

const AdminProductForm = ({ method, onSubmit, loading, product = {} }) => {
    const { t } = useTranslation();
    const [type, setType] = useState("timers");

    const irrigationMethods = [
        "drip",
        "micro",
        "subsurface",
        "sprinkler"
    ];

    useEffect(() => {
        product.type && setType(product.type);
    }, [product]);

    return (
        <div className="admin-forms">
            <h1>{t(`admin.${method}.title`)}</h1>

            <div className="content">
                <form onSubmit={onSubmit}>
                    <Input label={`${t("admin.create.name")}*`} name={"title"} value={product.title} />
                    <CreateImage defaultValues={product.images || []} />
                    <Input label={`${t("admin.create.price")}*`} name={"price"} type={"number"} min={0} value={product.price} />
                    <Input label={`${t("admin.create.inStock")}*`} name={"inStock"} type={"number"} min={0} value={product.inStock} />

                    <CreateSelect type={type} setType={setType} typeDetails={product.typeDetails} company={product.company} />

                    {
                        productSpecsData[type].map(spec => {
                            const specValue = product.specs?.find(
                                item => item.name === spec.name
                            )?.value ?? "";

                            return spec.type === "select" ? (
                                <div className="form-item" key={spec.name}>
                                    <label htmlFor={`specs.${spec.name}`}>{t(spec.key)}</label>
                                    <SelectInput
                                        name={`specs.${spec.name}`}
                                        options={spec.options.map(option => ({
                                            ...option,
                                            text: t(option.text)
                                        }))}
                                        defaultValue={specValue}
                                    />
                                </div>
                            ) : (
                                <Input
                                    key={spec.name}
                                    label={t(spec.key)}
                                    name={`specs.${spec.name}`}
                                    type={spec.type}
                                    min={spec.type === "number" ? 0 : null}
                                    value={specValue}
                                />
                            );
                        })
                    }

                    <div className="form-item supported-methods">
                        <legend>{`${t("admin.create.supported-methods.title")}*`}</legend>

                        {
                            Array(4).fill(0).map((_, i) => (
                                <label className="item method" key={product.supportedMethods}>
                                    <input
                                        type="checkbox"
                                        name="supportedMethods"
                                        value={irrigationMethods[i]}
                                        defaultChecked={product.supportedMethods?.includes(irrigationMethods[i])}
                                    />
                                    <span>
                                        {t(`admin.create.supported-methods.content.${i}`)}
                                    </span>
                                </label>
                            ))
                        }
                    </div>

                    <div className="form-item">
                        <label htmlFor="description">{t("admin.create.description")}*</label>
                        <textarea className="item" name="description" id="description" defaultValue={product.description}></textarea>
                    </div>

                    <button disabled={loading} className="link primary" type="submit">{loading ? t("common.loading") : t(`admin.${method}.submit`)}</button>
                </form>
            </div >
        </div >
    );
}

export default AdminProductForm;