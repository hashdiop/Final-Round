import mongoose from 'mongoose'

const propertySchema = new mongoose.Schema({
  ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  address: {
    type: String,
    required: true,
    trim: true
  },
  type: {
    type: String,
    required: true,
    enum: ['Appartement', 'Maison', 'Studio'] // optionnel : pour valider les types
  },
  surface: {
    type: Number,
    required: true
  },
  rentAmount: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['loué', 'libre'],
    default: 'libre'
  }
}, {
  timestamps: true // ajoute createdAt et updatedAt automatiquement
});


const PropertyModel = mongoose.model('Property', propertySchema);

export default PropertyModel