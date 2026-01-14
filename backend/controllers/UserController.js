import UserModel from '../models/UserModel.js'


// Get All user function
const getAll = async (req,res) => {
    try {
        const users = await UserModel.find()
        res.json(users)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

// Update user Infos
const updateUser = async (req,res)=>{
    if(req.body.name!=null){
        res.user.name = req.body.name
    }
    if(req.body.email!=null){
        res.user.email = req.body.email
    }
    if(req.body.password!=null){
        res.user.password = req.body.password
    }
    if(req.body.phone!=null){
        res.user.phone = req.body.phone
    }
    try {
        const updatedUser = await res.user.save()
        res.json(updatedUser)
    } catch (error) {
        res.status(400).json({message:`Error: ${error.message}`})
    }
}


export default {
    getAll,
    updateUser
}