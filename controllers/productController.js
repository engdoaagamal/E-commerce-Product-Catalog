const Product = require("../models/Product");



const createProduct = async(req, res) => {
  try {
    const { name, price } = req.body;

  if (!name || price == null) {
       return res.status(400).json({ success: false, msg: "Missing required fields: name or price" });

  }

 const product= await Product.create({ name, price })
      res.status(201).json({ success: true, msg: "Product Created", data: product });
  } catch (error) {
     console.log(error);
        res.status(500).json({ success: false, msg: "Server Error", error: error.message });
  }
  
  
};

const getAllProducts = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit )|| 10;

    const products = await Product.find().limit(limit);
        res.status(200).json({ success: true, msg: "Products fetched", data: products });
  } catch (error) {
    console.log(error);
      res.status(500).json({ success: false, msg: "Server Error", error: error.message });
  }
};

module.exports = { createProduct, getAllProducts };
