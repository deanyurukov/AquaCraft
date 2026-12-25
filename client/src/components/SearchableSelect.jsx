import Select, { components } from "react-select";
import { useTranslation } from "react-i18next";

const SearchableSelect = props => {
    const { t } = useTranslation();

    return (
        <Select
            {...props}
            isSearchable
            noOptionsMessage={() => t("checkout.noResult")}
            components={{
                IndicatorSeparator: () => null,
                DropdownIndicator: props => (
                    <components.DropdownIndicator {...props}>
                        <svg viewBox="0 0 24 24" width="24" height="24">
                            <path fill="#9F9F9F" d="M7 10l5 5 5-5z" />
                        </svg>
                    </components.DropdownIndicator>
                )
            }}
            styles={{
                control: (base, state) => ({
                    ...base,
                    border: `2px solid ${state.isFocused ? "var(--color-primary)" : "var(--color-gray)"}`,
                    borderRadius: state.isFocused ? "3px" : "0",
                    outline: "none",
                    boxShadow: "none",
                    width: "100%",
                    minHeight: "unset",
                    fontSize: "0.9rem",
                    color: "#000000",
                    padding: "0.35rem 0.5rem",
                    transition: "all 0.2s linear",
                    "&:hover": {
                        borderColor: state.isFocused ? "var(--color-primary)" : "var(--color-gray)"
                    }
                }),
                menu: base => ({
                    ...base,
                    borderRadius: "0",
                    zIndex: 10
                }),
                menuList: base => ({
                    ...base,
                    padding: "0"
                }),
                option: (base, state) => ({
                    ...base,
                    backgroundColor: state.isSelected
                        ? "var(--color-primary)"
                        : state.isFocused
                            ? "var(--color-primary-pale)"
                            : "white",
                    color: state.isSelected ? "white" : "inherit",
                    cursor: "pointer",
                    "&:active": {
                        backgroundColor: "var(--color-primary-pale)"
                    }
                })
            }}
        />
    );
};

export default SearchableSelect