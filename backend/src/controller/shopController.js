import {createOrder, getAllProducts, getAllProductsAdvanced, getCartItem, getCategories, getOrders} from "../model/shopModel.js"


export const products = async (req, res) => {

    try{
        const products = await getAllProducts()
        res.json(products)
    }
    catch(err){
        res.status(500).json({message:"Something went wrong"})
    }
}
export const categories = async (req, res) => {

    try{
        const rows = await getCategories()
        res.json(rows)
    }
    catch(err){
        res.status(500).json({message:"Something went wrong"})
    }

}
export const productsAdvanced = async (req, res) => {

    try{
        const data = await getAllProductsAdvanced(req.query)
        res.json(data)
    }
    catch(err){
        res.status(500).json({message:"Something went wrong"})
    }

}
export const cartItem = async (req,res)=>{

    try{

        const item = await getCartItem(req.params.id)

        res.json(item)

    }
    catch(err){

        res.status(500).json({message:"Something went wrong"})

    }

}
export const order = async (req,res)=>{

    try{

        const { name, phone, address, items } = req.body

        const id = await createOrder(name, phone, address, items)

        res.json({ id })

    }
    catch(err){
        res.status(500).json({message:"Something went wrong"})
    }

}
export const orders = async (req, res) => {

    try {

        const rows = await getOrders()

        res.json(rows)

    } catch (err) {

        res.status(500).json({ message: "Something went wrong" })

    }

}