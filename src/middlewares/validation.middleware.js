export const  ValidationMiddleware = ( schema, target="body")=> {
    const ALLOWED_TARGERS = ["body","query", "params"];

    if(!ALLOWED_TARGERS.includes(target)){
        throw new error("validation target must be one of: body, query or params");
    }
    return (req,res,next) => {
        const {error,value} = schema.validate(req[target]);

        if(error) {
            return res.status(400).send({
                success: false,
                error: error?.details || error,
            });
        }

        req.body=value;
        next();
    };
};