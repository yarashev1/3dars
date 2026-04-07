import express from "express";
import { APP_PORT } from "./configs/app.config.js";
import apiRouter from "./routes/index.js";
import {connectDB} from "./configs/db.config.js"
import { ErrorHandlerMiddleWare } from "./middlewares/error.hanler.middlware.js";

  const app =express();

  app.use(express.json())
  connectDB()
  .then((res)=> console.log(res))
  .catch()

  app.use("/api", apiRouter)

  app.all("*splat",(req,res) => {
    res.status(404).send({
      success:false,
      message:`givn URl : ${req.url} not found`
    });
  });

  //eror handle middleWare
  app.use(ErrorHandlerMiddleWare)

  await connectDB()



  app.listen(APP_PORT, () => {
    console.log(`listening on ${APP_PORT}`);
  });