const express = require("express");
const router = express.Router();

const productsController = require("../controllers/products.controller");

router.post('/', productsController.Create);
router.get('/', productsController.GetAll);

module.exports = router;