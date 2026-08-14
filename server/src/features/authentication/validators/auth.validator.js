export const validateRegister= (userData)=>{
    const{full_name,email,phone,password}=userData;


    if(!full_name || !email || !phone || !password){
        return{
            success: false,
            messsage:"all fields are required"
        }
    }

    return{
        success:true
    }
}