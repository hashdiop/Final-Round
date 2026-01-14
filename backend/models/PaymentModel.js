import mongoose from 'mongoose'

const paymentSchema = new mongoose.Schema({
  tenantId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Tenant',
    required: true
  },
  propertyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Property',
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['payé', 'en retard'],
    default: 'payé'
  }
}, {
  timestamps: true // ajoute createdAt et updatedAt automatiquement
});

const PaymentModel = mongoose.model('Payment', paymentSchema);
export default PaymentModel