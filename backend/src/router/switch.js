import { Router } from "express"
import productRouter from "./shop.js"

const router = Router()

router.use("/shop", productRouter)

export default router
