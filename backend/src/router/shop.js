import { Router } from "express"
import {products, orders, order, cartItem, categories, productsAdvanced} from "../controller/shopController.js"

const router = Router()

router.get("/products", products)
router.get("/orders", orders)
router.post("/order", order)
router.get("/products/advanced", productsAdvanced)
router.get("/categories", categories)
router.get("/cart/:id", cartItem)

export default router