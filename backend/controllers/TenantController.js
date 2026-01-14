import TenantModel from '../models/TenantModel.js'

// Get All Tenants
const getAllTenants = async (req,res)=>{
    try {
        const tenants = await TenantModel.find()
        res.json(tenants)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}


// Get One Tenant
const getOneTenant = (req,res)=>{
    res.send(`Req sent : ${res.tenant}`)
}


// Create one tenant
const createOneTenant =  async (req, res) => {
  const tenant = new TenantModel({
    propertyId: req.body.propertyId,
    name: req.body.name, 
    email: req.body.email,
    phone: req.body.phone,
    startDate: req.body.startDate,
    endDate: req.body.endDate,
  });

  try {
    const newTenant = await tenant.save();
    res.status(201).json(newTenant);
  } catch (error) {
    res.status(400).json({ message: `Error: ${error.message}` });
  }
}

// Update One Tenant
const updateTenant = async (req, res) => {
  if (req.body.propertyId != null) {
    res.tenant.propertyId = req.body.PropertyId;
  }
  if (req.body.name != null) {
    res.tenant.name = req.body.name;
  }
  if (req.body.email != null) {
    res.tenant.email = req.body.email;
  }
  if (req.body.phone != null) {
    res.tenant.phone = req.body.phone;
  }
  if (req.body.startDate != null) {
    res.tenant.startDate = req.body.startDate;
  }
  if (req.body.endDate != null) {
    res.tenant.endDate = req.body.endDate;
  }
  

  try {
    const updatedTenant = await res.tenant.save();
    res.json(updatedTenant);
  } catch (error) {
    res.status(400).json({ message: `Error: ${error.message}` });
  }
}

// Delete one tenant
const deleteTenant = async (req, res) => {
  try {
    await res.tenant.deleteOne({_id:req.params.id});
    res.json({ message: 'Tenant deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: `Error: ${error.message}` });
  }
}


export default {
    getAllTenants,
    getOneTenant,
    createOneTenant,
    updateTenant,
    deleteTenant
}