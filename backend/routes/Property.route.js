import express from 'express'
import PropertyModel from '../models/PropertyModel.js'
import Checker from '../middlewares/gets.js'
import PropertyController from '../controllers/PropertyController.js'
const router = express.Router()


//Get all properties
router.get('/',PropertyController.getAllProperties)

// Get one property
router.get('/:id',Checker.getProperty,(req,res)=>{
    res.send(`Req sent : ${res.property}`)
})

// Créer une nouvelle propriété
router.post('/', PropertyController.createOneProperty);

// Modifier infos de la propriété
router.patch('/:id', Checker.getProperty, PropertyController.updateProperty);


// Supprimer une propriété
router.delete('/:id', Checker.getProperty, PropertyController.deleteProperty);




export default router