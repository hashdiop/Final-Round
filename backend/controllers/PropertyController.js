import PropertyModel from '../models/PropertyModel.js'


// Get All Properties
const getAllProperties = async (req,res)=>{
    try {
        const properties = await PropertyModel.find()
        res.json(properties)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}


// Get a single property
const getOneProperty = (req,res)=>{
    res.send(`Req sent : ${res.property}`)
}


// Create one property

const createOneProperty = async (req, res) => {
  const property = new PropertyModel({
    ownerId: req.body.ownerId,   // référence vers un User
    title: req.body.title,
    address: req.body.address,
    type: req.body.type,
    surface: req.body.surface,
    rentAmount: req.body.rentAmount,
    status: req.body.status
  });

  try {
    const newProperty = await property.save();
    res.status(201).json(newProperty);
  } catch (error) {
    res.status(400).json({ message: `Error: ${error.message}` });
  }
}

// Update a property 
const updateProperty =  async (req, res) => {
  if (req.body.title != null) {
    res.property.title = req.body.title;
  }
  if (req.body.address != null) {
    res.property.address = req.body.address;
  }
  if (req.body.type != null) {
    res.property.type = req.body.type;
  }
  if (req.body.surface != null) {
    res.property.surface = req.body.surface;
  }
  if (req.body.rentAmount != null) {
    res.property.rentAmount = req.body.rentAmount;
  }
  if (req.body.status != null) {
    res.property.status = req.body.status;
  }

  try {
    const updatedProperty = await res.property.save();
    res.json(updatedProperty);
  } catch (error) {
    res.status(400).json({ message: `Error: ${error.message}` });
  }
}


// Delete a property
const deleteProperty = async (req, res) => {
  try {
    await res.property.deleteOne({_id:req.params.id});
    res.json({ message: 'Property deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: `Error: ${error.message}` });
  }
}

export default {
    getAllProperties,
    getOneProperty,
    createOneProperty,
    updateProperty,
    deleteProperty
}