
const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: true 
  },
  author: { 
    type: String, 
    required: true 
  },
  publication_date: { 
    type: Date, 
    required: true 
  },
  genre: { 
    type: String, 
    required: true 
  },
  available: { 
    type: Boolean, 
    default: true 
  }
}, {
  timestamps: true // Ajoute createdAt et updatedAt automatiquement
});

module.exports = mongoose.model('Book', bookSchema);