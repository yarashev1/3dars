export const ErrorHandlerMiddleWare = (err,req,res,nex) => {
    if(err.isExeption){
        return res.status(err.status).json({
            success: false,
            message: err.message,
        });
    }

  console.log(err)

res.ststus(500).send({
    success: false,
    message: "internal server error",
 });
};