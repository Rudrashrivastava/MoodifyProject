const mongoose=require('mongoose');

const blacklistSchema=new mongoose.Schema({

    token:{
        type:String,
        required:[true,"token id required for blacklisting"],
        unique:true
    }
},{
    timestamps:true
})

const blacklistModel=mongoose.model("blacklist",blacklistSchema);

module.exports=blacklistModel;
