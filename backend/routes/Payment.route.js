import express from 'express'
import PaymentModel from '../models/PaymentModel.js'
import Checker from '../middlewares/gets.js'
import PaymentController from '../controllers/PaymentController.js'
const router = express.Router()


//Get all Payments
router.get('/',PaymentController.getAllPayments)

// get one tenant payments
router.get('/:tenant',PaymentController.getAllPayments)

// Get one payment
router.get('/:id',Checker.getPayment,PaymentController.getOnePayment)

// Créer un nouveau paiement 
router.post('/',PaymentController.createOnePayment);

// Modifier infos du paiement
router.patch('/:id', Checker.getPayment,PaymentController.updatePayment );


// Supprimer un paiement
router.delete('/:id', Checker.getPayment, PaymentController.deletePayment);


export default router