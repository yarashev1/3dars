import { Router } from "express";
import { createBook, getAllBooks } from "../controllers/book.controller.js";
import {  ValidationMiddleware } from "../middlewares/validation.middleware.js";
import { CreateBookSchema } from "../schemas/book/create-book.schema.js";
import { get } from "mongoose";
import { GetBooksQuerySchema } from "../schemas/book/get-books-query.schema.js";

const bookrouter = Router()

bookrouter
.get("/", ValidationMiddleware(GetBooksQuerySchema,"query"),getAllBooks)
.post("/", ValidationMiddleware(CreateBookSchema),createBook)



export default bookrouter;