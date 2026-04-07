import { BadRequestException } from "../exceptions/bad-reques.exception";

 refresh = async (req, res, next ) => {
    try {
        
        const {refreshToken}=req.body;

        if(!refreshToken){
            throw new BadRequestException("token not given");
        }

        const payload = jwt.verify(
            refreshToken, 
            jwtConfig.REFRESH_TOKEN_SECRET_KEY,
        );
         const accessToken = this.#_generateAccessToken
    } catch (error) {
        
    }

    #_comparePass = async (originalPass)
 }