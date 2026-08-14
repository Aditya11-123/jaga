import { validateRegister } from "../validators/auth.validator.js";
import { registerUser } from "../services/auth.service.js";


export const register=async(req,res)=>{
    //get data from request
    const userData=req.body;

    //check validation
    const validation=validateRegister(userData)

     if(!validation.success){
        return res.status(400).json(validation)
     }

    //if validate success go the service 
    const result=await registerUser(userData)

    //service send result to the client
    return res.status(200).json(result)
}