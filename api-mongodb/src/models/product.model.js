const mongoose = require("mongoose");

/**
 * name -> chaine de caractères, obligatoire, longueur min : 3 caractères | max : 50 caractères
 * description -> chaine de caractères, obligatoire, longueur max 150 caractères
 * price -> nombre, min 0, obligatoire
 * isInStock -> booléen, defaut : true
 */

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minLength: 3,
        maxLength: 50,
        unique: true
    },

    description: {
        type: String,
        required: true,
        maxLength: 150
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    inStock: {
        type: Boolean,
        default: true
    }    
}, {
    timestamps: true
});

const Product = mongoose.model('Product', productSchema);

module.exports = Product;