import mongoose , {Schema,Document} from "mongoose";

export interface IReview extends Document{
    reviewer:mongoose.Types.ObjectId;
    reviewee:mongoose.Types.ObjectId;
    rating:number;
    comment?:string;
    createdAt?:Date;

}

const ReviewSchema=new Schema<IReview>({
    reviewer:{type:Schema.Types.ObjectId,ref:'User',required:true},
    reviewee:{type:Schema.Types.ObjectId,ref:'User',required:true},
    rating:{type:Number,required:true,min:1,max:5},
    comment:{type:String},
    createdAt:{type:Date,default:Date.now}
});

export default (mongoose.models.Review as mongoose.Model<IReview>) || mongoose.model<IReview>('Review',ReviewSchema);