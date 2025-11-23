const User=require('../models/users')

exports.createUser=async(req,res)=>{
    try {
        let users=await User.create(req.body);
        res.json(users)
    } catch (error) {
        res.status(404).json({error:error.message})        
    }
}

exports.getUser=async(req,res)=>{
    try {
        let users=await User.find()
        res.json(users)
    } catch (error) {
        res.status(404).json({error:error.message})
    }
}

exports.updateUser=async(req,res)=>{
    try {
        let users=await User.findByIdAndUpdate(req.params.id,req.body,{new:true})
        res.json(users)
    } catch (error) {
     res.status(404).json({error:error.message})   
    }
}

exports.deleteUser=async(req,res)=>{
    try {
        let users=await User.findByIdAndDelete(req.params.id)
        res.json(users)
    } catch (error) {
        res.status(404).json({error:error.message})
    }
}
