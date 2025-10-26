import { getAllProducts } from "../models/productModel.js";

export const fetchProducts = (req, res) => {
  getAllProducts((err, products) => {
    if (err) res.status(500).json({ error: err });
    else res.json(products);
  });
};
