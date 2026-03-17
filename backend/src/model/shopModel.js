import pool from "../../db.js";

export const getAllProducts = async () => {

    const [rows]=await pool.query("SELECT * FROM items")

    return rows

}
export const getCategories = async () => {

    const [rows] = await pool.query(`
        SELECT DISTINCT category FROM items
    `)

    return rows

}
export const getAllProductsAdvanced = async (query) => {

    let sql = "SELECT * FROM items WHERE 1=1"
    const params = []

    if(query.q){
        sql += " AND title LIKE ?"
        params.push(`%${query.q}%`)
    }

    if(query.category){
        sql += " AND category = ?"
        params.push(query.category)
    }


    if(query.sortBy){
        const order = query.order === "desc" ? "DESC" : "ASC"
        sql += ` ORDER BY ${query.sortBy} ${order}`
    }

    if(query.limit){
        const limit = +(query.limit)
        const page = +(query.page || 1)
        const offset = (page - 1) * limit

        sql += " LIMIT ? OFFSET ?"
        params.push(limit, offset)
    }

    const [rows] = await pool.query(sql, params)

    return rows
}
export const getCartItem = async (id) => {

    const [rows] = await pool.query(`
        SELECT
            id,
            title,
            price,
            thumbnail
        FROM items
        WHERE id = ?
    `,[id])

    return rows[0]

}
export const getOrders = async () => {

    const [rows] = await pool.query(`SELECT
                                         orders.id,
                                         orders.name,
                                         orders.phone,
                                         orders.address,
                                         orders.created_at,
                                         order_items.qty AS product_qty,
                                         items.title AS product_name,
                                         COUNT(order_items.id) AS items_count
                                     FROM orders
                                              LEFT JOIN order_items
                                                        ON orders.id = order_items.order_id
                                              LEFT JOIN items
                                                        ON order_items.item_id = items.id
                                     GROUP BY orders.id, items.title, order_items.qty
                                     ORDER BY orders.id DESC`);

    return rows
}


export const createOrder = async (name, phone, address, items) => {

    const [order] = await pool.query(`
        INSERT INTO orders (name, phone, address)
        VALUES (?, ?, ?)
    `,[name, phone, address])

    const orderId = order.insertId

    for(const item of items){

        await pool.query(`
            INSERT INTO order_items
                (order_id,item_id,title,price,qty)
            VALUES (?, ?, ?, ?, ?)
        `,[
            orderId,
            item.id,
            item.title,
            item.price,
            item.qty
        ])
    }

    return orderId
}