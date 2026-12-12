const CheckoutProduct = ({ product }) => {
    return (
        <div className="product">
            <p className="title">{product.product.title}</p>
            <span>x {product.quantity}</span>
            <p className="price">€{(product.product.price * product.quantity).toFixed(2)}</p>
        </div>
    );
}

export default CheckoutProduct;