import PaymentModel from '../models/PaymentModel.js'

// Get all payments
const getAllPayments = async (req,res)=>{
    try {
        const payments = await PaymentModel.find()
        res.json(payments)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

// Get One payment
const getOnePayment = (req,res)=>{
    res.send(`Req sent : ${res.payment}`)
}

// Create new payment
const createOnePayment =  async (req, res) => {
  const payment = new PaymentModel({
    tenantId: req.body.tenantId,
    propertyId: req.body.propertyId,
    amount: req.body.amount,
    date: req.body.date,
    status: req.body.status
  });

  try {
    const newPayment = await payment.save();
    res.status(201).json(newPayment);
  } catch (error) {
    res.status(400).json({ message: `Error: ${error.message}` });
  }
}

// Update Payment
const updatePayment = async (req, res) => {
  if (req.body.tenantId != null) {
    res.payment.tenantId = req.body.tenantId;
  }
  if (req.body.propertyId != null) {
    res.payment.propertyId = req.body.PropertyId;
  }
  if (req.body.amount != null) {
    res.payment.amount = req.body.amount;
  }
  if (req.body.status != null) {
    res.payment.status = req.body.status;
  }

  try {
    const updatedPayment = await res.payment.save();
    res.json(updatedPayment);
  } catch (error) {
    res.status(400).json({ message: `Error: ${error.message}` });
  }
}


// Delete a payment
const deletePayment = async (req, res) => {
  try {
    await res.payment.deleteOne({_id:req.params.id});
    res.json({ message: 'Payment deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: `Error: ${error.message}` });
  }
}


export default {
    getAllPayments,
    getOnePayment,
    createOnePayment,
    updatePayment,
    deletePayment
}