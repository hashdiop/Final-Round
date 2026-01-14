import mongoose from 'mongoose'

const tenantSchema = new mongoose.Schema({
  propertyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Property',
    required: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    trim: true,
    lowercase: true
  },
  phone: {
    type: String,
    trim: true
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    default: null // optionnel
  }
}, {
  timestamps: true // ajoute createdAt et updatedAt automatiquement
});

const TenantModel = mongoose.model('Tenant', tenantSchema);

export default TenantModel