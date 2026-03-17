import { axios } from "./util/api.js"
import {renderProducts, renderOrders, renderCategories} from "./dom.js"


export const products = async () => {

    const res = await axios("http://localhost:3051/shop/products")

    renderProducts(res)

}


export const orders = async () => {

    const res = await axios("http://localhost:3051/shop/orders")

    renderOrders(res)

}
export const productsAdvanced = async (params = "") => {

    const res = await axios(`http://localhost:3051/shop/products/advanced${params}`)

    renderProducts(res)

}
export const categories = async () => {

    const res = await axios("http://localhost:3051/shop/categories")

    renderCategories(res)

}

export const addToCart = async (id) => {

    const res = await axios(`http://localhost:3051/shop/cart/${id}`)

    return res

}


export const createOrder = async (name, phone, address, items) => {

    const res = await axios("http://localhost:3051/shop/order", {
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body: JSON.stringify({ name, phone, address, items })
    })

    return res

}