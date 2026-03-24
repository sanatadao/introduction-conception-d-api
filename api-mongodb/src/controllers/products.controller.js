const Product = require("../models/product.model");

exports.Create = async (req, res) => {
    try {
        const { name, description, price } = req.body;

        const newProduct = await Product.create({ name, description, price });

        return res.status(201).json({
            error: false,
            message: "Produit créé avec succès",
            data: newProduct
        });
    } catch (error) {
        console.error("create error:", error);
        return res.status(500).json({
            error: true,
            message: "Une erreur interne est survenue, veuillez réessayer plus tard."
        });
    }
}

exports.GetAll = async (req, res) => {
    try {
        const products = await Product.find();

        return res.status(200).json({
            error: false,
            message: "Produits récupérés avec succès",
            data: products
        });
    } catch (error) {
        console.error("get all error:", error);
        return res.status(500).json({
            error: true,
            message: "Une erreur interne est survenue, veuillez réessayer plus tard."
        });
    }
}