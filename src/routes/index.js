import { Router } from "express";
import categoryRouter from "./category.router.js";
import bookrouter from "./book.router.js";


const apiRouter = Router()

apiRouter
.use("/categories",categoryRouter)
.use("/books",bookrouter)


export default  apiRouter