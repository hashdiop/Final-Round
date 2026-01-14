import express from 'express'
import TenantModel from '../models/TenantModel.js'
import Checker from '../middlewares/gets.js'
import TenantController from '../controllers/TenantController.js'
const router = express.Router()


//Get all Tenants
router.get('/',TenantController.getAllTenants)

// Get one tenant
router.get('/:id',Checker.getTenant,TenantController.getOneTenant)

// Créer un nouveau locataire
router.post('/',TenantController.createOneTenant);

// Modifier infos du locataire
router.patch('/:id', Checker.getTenant,TenantController.updateTenant);


// Supprimer un locataire
router.delete('/:id', Checker.getTenant,TenantController.deleteTenant);


export default router