import api from "./axios";
// ovde idu svi api pozivi ka backendu, da bi ih koristio u hookovima i komponentama

// USERS API
export const syncUser = async (userData) => {
    const {data} = await api.post("/users/sync", userData); // ovo ti je samo nastavak na baseURL dobijes -> http://localhost:3000/api/users/sync
    return data;
}

// Products API
export const getAllProducts = async () => {
    const {data} = await api.get("/products");
    return data;
}

export const getProductById = async (id) => {
    const {data} = await api.get(`/products/${id}`);
    return data;
}

export const getMyProducts = async () => {
    const {data} = await api.get("/products/my"); // products of logged users
    return data;
}

export const createProduct = async (productData) => {
    const {data} = await api.post("/products", productData);
    return data;
}

export const updateProduct = async ({id, ...productData}) => {
    const {data} = await api.put(`/products/${id}`, productData);
    return data;
}

export const deleteProduct = async (id) => {
    const {data} = await api.delete(`/products/${id}`);
    return data;
}

// Comments API
export const createComment = async ({productId, content}) => {
    const {data} = await api.post(`/comments/${productId}`, {content});
    return data;
}
export const deleteComment = async ({commentId }) => {
    const {data} = await api.delete(`/comments/${commentId}`);
    return data;
}