import { v2 as cloudinary } from "cloudinary";
import ProductModel from "../models/productModel.js";

// Add New product
const addProduct = async (req, res) => {
    try {
        const { name, description, price, category, subCategory, sizes, bestseller } = req.body;

        const image1 = req.files?.image1?.[0];
        const image2 = req.files?.image2?.[0];
        const image3 = req.files?.image3?.[0];
        const image4 = req.files?.image4?.[0];
        const image5 = req.files?.image5?.[0];

        const images = [image1, image2, image3, image4, image5].filter(
            (item) => item && typeof item.path === "string" && item.path.length > 0
        );

        if (images.length === 0) {
            return res.status(400).json({
                success: false,
                message: "At least one product image is required (image1..image5).",
            });
        }

        const imagesUrl = await Promise.all(
            images.map(async (item) => {
                let result = await cloudinary.uploader.upload(item.path, {resource_type: 'image'});
                return result.secure_url;
            })
        );

        const productData = {
            name,
            description,
            category,
            price: Number(price),
            subCategory,
            bestseller: bestseller === "true" ? true : false,
            sizes: JSON.parse(sizes),
            image: imagesUrl,
            date: Date.now() 
        }
        console.log(productData);

        const product = new ProductModel(productData);
        await product.save();

        res.status(200).json({ success: true, message: "Product added successfully" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Error occurred while adding product" });
    }

}

// List All products
const listProducts = async (req, res) => {
    try {
        const products = await ProductModel.find({});
        res.status(200).json({success:true, products});
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }

}

// Remove Product
const removeProduct = async (req, res) => {
    try {
        await ProductModel.findByIdAndDelete(req.body.id);
        res.status(200).json({ success: true, message: "Product removed successfully" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }

}

// Get Single Product Details
const singleProduct = async (req, res) => {
    try {
        const { productId } = req.body;
        const product = await ProductModel.findById(productId);
        res.status(200).json({ success: true, product });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }

}

export { addProduct, listProducts, removeProduct, singleProduct };