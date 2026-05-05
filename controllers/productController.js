import Product from "../models/Product.js";

export async function addProduct(req, res) {

  try {

    const product =
      await Product.create(req.body);

    res.json(product);

  } catch (error) {

    console.log(error);

    res
      .status(500)
      .json("Something went wrong");

  }

}

export async function getProducts(req, res) {

  try {

    const products =
      await Product.find();

    res.json(products);

  } catch (error) {

    console.log(error);

    res
      .status(500)
      .json("Something went wrong");

  }

}

export async function getProduct(req, res) {

  try {

    const product =
      await Product.findById(
        req.params.id
      );

    res.json(product);

  } catch (error) {

    console.log(error);

    res
      .status(500)
      .json("Something went wrong");

  }

}

export async function updateProduct(req, res) {

  try {

    const updatedProduct =
      await Product.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    res.json(updatedProduct);

  } catch (error) {

    console.log(error);

    res
      .status(500)
      .json("Something went wrong");

  }

}

export async function deleteProduct(req, res) {

  try {

    await Product.findByIdAndDelete(
      req.params.id
    );

    res.json("Product deleted");

  } catch (error) {

    console.log(error);

    res
      .status(500)
      .json("Something went wrong");

  }

}