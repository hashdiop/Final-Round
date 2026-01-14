import UserModel from '../models/UserModel.js'
import PropertyModel from '../models/PropertyModel.js'
import TenantModel from '../models/TenantModel.js'
import PaymentModel from '../models/PaymentModel.js'


// Check the payment
async function getPayment(req,res,next){
    let payment
    const theId = req.params.id
    try {
        payment = await PaymentModel.findById(theId).populate('tenantId').populate('propertyId')
        if (payment==null){
            res.status(404).json({message:"Cannot find that Payment"})
        }
    } catch (error) {
        console.log("Error");
        res.status(500).json({message:error.message})
    }
    res.payment = payment
    next()
}

// Check the property
async function getProperty(req,res,next){
    let property
    const theId = req.params.id
    try {
        property = await PropertyModel.findById(theId).populate('ownerId', 'name email phone')
        if (property==null){
            res.status(404).json({message:"Cannot find that User"})
        }
    } catch (error) {
        console.log("Error");
        res.status(500).json({message:error.message})
    }
    res.property = property
    next()
}


// Check the tenant
async function getTenant(req,res,next){
    let tenant
    const theId = req.params.id
    try {
        tenant = await TenantModel.findById(theId).populate('propertyId')
        if (tenant==null){
            res.status(404).json({message:"Cannot find that Tenant"})
        }
    } catch (error) {
        console.log("Error");
        res.status(500).json({message:error.message})
    }
    res.tenant = tenant
    next()
}


// Check the User
async function getUser(req,res,next){
    let user
    const theId = req.params.id
    try {
        user = await UserModel.findById(theId)
        if (user==null){
            res.status(404).json({message:"Cannot find that User"})
        }
    } catch (error) {
        console.log("Error");
        res.status(500).json({message:error.message})
    }
    res.user = user
    next()
}

export default  {
    getPayment,
    getProperty,
    getTenant,
    getUser
}