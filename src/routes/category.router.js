 import { Router } from "express";
import { createCategory, deletecategory, getAllcategories, updatecategory } from "../controllers/category.controller.js";


 const categoryRouter=Router();

 categoryRouter
 .get("/",getAllcategories)
 .post("/",createCategory)
 .put("/:id",updatecategory)
 .delete("/:id",deletecategory)



 export default categoryRouter;