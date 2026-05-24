import {Apiresponse} from "../utils/apiresponse.js";
import { asyncHandler } from "../utils/async-handler.js";

/** 
const healthcheck=async (req,res,next)=>{
    try{
        const user=await getUserFromDB()
        res.status(200).json(
            new ApiResponse(200,{message:"Server is running"})
        )
    }
    catch(error){
        next(err)
    }
};

*/
const healthCheck=asyncHandler(async(req,res)=>{
    res.status(200).json(new Apiresponse(200,{
        message:"Server is running"
    }));
});
export {healthCheck};