import mongoose,{Schema,Document} from "mongoose";

export interface IEndorsement extends Document{
    endorsedUser:mongoose.Types.ObjectId;
    endorser:mongoose.Types.ObjectId;
    skill:string;
    createdAt?:Date;
}


const EndorsementSchema=new Schema<IEndorsement>({
    endorsedUser:{type:Schema.Types.ObjectId,ref:'User',required:true},
    endorser:{type:Schema.Types.ObjectId,ref:'User',required:true},
    skill:{type:String,required:true},
    createdAt:{type:Date,default:Date.now}

});