import bcrypt from "bcrypt"
import { createUser } from "../repositories/auth.repository.js"

export const registerUser=async(userData)=>{
   const {password, ...userWithoutPassword}= userData;

   const passwordHash=await bcrypt.hash(password,10);


   const user=await createUser({
    ...userWithoutPassword,
    password_hash:passwordHash
   })

    return{
        success:true,
        message:"user created successfully",
        data:user
    }
}