export const user = {
    username: "Test User",
    email: "test@example.com",
    password: "password123"
};

export const product = {
    title: "Test Product",
    images: ["https://example.com/product.jpg"],
    description: "This is a test product description.",
    price: 49.99,
    inStock: 10,
    company: "hunter",
    type: "sprinklers",
    typeDetails: "Test sprinkler"
};

export const order = {
    name: "Test User",
    phone: "+359888123456",
    email: user.email,
    courier: "speedy",
    deliveryMethod: "toAddress",
    town: {
        id: 68134,
        name: "София, общ. Столична, обл. София (столица)"
    },
    street: "Test Street 1",
    entrance: "A",
    instructions: ""
};