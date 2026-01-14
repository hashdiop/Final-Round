import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,   // email doit être unique
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true  // stocké en version hashée
  },
  phone: {
    type: String,
    trim: true
  },
  resetToken: {
    type: String,
    default: null   // optionnel
  }
}, {
  timestamps: true // ajoute automatiquement createdAt et updatedAt
});

const UserModel = mongoose.model('User', userSchema);

export default UserModel