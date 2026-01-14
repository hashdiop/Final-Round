import express from 'express'
import UserModel from '../models/UserModel.js'
import Checker from '../middlewares/gets.js'
import UserController from '../controllers/UserController.js'

const router = express.Router()


//Get all users 
router.get('/',UserController.getAll)

// Modifier infos de l'utilisateur
router.patch('/:id',Checker.getUser,UserController.updateUser) 



export default router