
import slugify from "slugify";
import productModel from "../models/productModel.js";
import fs from "fs";
import categoryModel from "../models/CategoryModel.js";

// ================= CREATE PRODUCT ================= //
export const createProductController = async (req, res) => {
  try {
    const { name, description, price, category, quantity, shipping } =
      req.fields;
    const { photo } = req.files;

    // Validation
    if (!name || !description || !price || !category || !quantity) {
      return res.status(400).send({
        success: false,
        message: "All fields are required",
      });
    }

    if (photo && photo.size > 1000000) {
      // 1MB limit
      return res.status(400).send({
        success: false,
        message: "Photo should be less than 1MB",
      });
    }

    const product = new productModel({
      ...req.fields,
      price: Number(price),
      slug: slugify(name, { lower: true, strict: true }),
    });

    if (photo) {
      product.photo.data = fs.readFileSync(photo.path);
      product.photo.contentType = photo.type;
    }

    await product.save();

    res.status(201).send({
      success: true,
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    console.error("Error creating product:", error);
    res.status(500).send({
      success: false,
      message: "Error in creating product",
      error: error.message,
    });
  }
};

// ================= UPDATE PRODUCT ================= //
export const updateProductController = async (req, res) => {
  try {
    const { name, description, price, category, quantity, shipping } =
      req.fields;
    const { photo } = req.files;
    const { pid } = req.params;

    // Validate required fields
    if (!name || !description || !price || !category || !quantity) {
      return res.status(400).send({
        success: false,
        message: "All fields are required",
      });
    }

    // Find and update product
    const product = await productModel.findById(pid);
    if (!product) {
      return res.status(404).send({
        success: false,
        message: "Product not found",
      });
    }

    // Update fields
    const updateData = {
      ...req.fields,
      price: Number(price),
      slug: slugify(name, { lower: true, strict: true }),
    };

    if (photo) {
      if (photo.size > 1000000) {
        return res.status(400).send({
          success: false,
          message: "Photo should be less than 1MB",
        });
      }
      product.photo.data = fs.readFileSync(photo.path);
      product.photo.contentType = photo.type;
      await product.save();
    }

    const updatedProduct = await productModel.findByIdAndUpdate(
      pid,
      updateData,
      { new: true, runValidators: true }
    );

    res.status(200).send({
      success: true,
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (error) {
    console.error("Error updating product:", error);
    res.status(500).send({
      success: false,
      message: "Error in updating product",
      error: error.message,
    });
  }
};

// ================= GET ALL PRODUCTS ================= //
export const getProductController = async (req, res) => {
  try {
    const products = await productModel
      .find({})
      .select("-photo")
      .populate("category")
      .sort({ createdAt: -1 })
      .lean();

    res.status(200).send({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).send({
      success: false,
      message: "Error fetching products",
      error: error.message,
    });
  }
};

// ================= GET SINGLE PRODUCT ================= //
export const getSingleProductController = async (req, res) => {
  try {
    const { slug } = req.params;

    const product = await productModel
      .findOne({ slug })
      .populate("category")
      .select("-photo");

    if (!product) {
      return res.status(404).send({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).send({
      success: true,
      message: "Product fetched successfully",
      product,
    });
  } catch (error) {
    console.error("Error fetching product:", error);
    res.status(500).send({
      success: false,
      message: "Error fetching product",
      error: error.message,
    });
  }
};

// ================= PHOTO CONTROLLER ================= //
export const productPhotoController = async (req, res) => {
  try {
    const product = await productModel.findById(req.params.pid).select("photo");

    if (!product || !product.photo.data) {
      return res.status(404).send({
        success: false,
        message: "No photo found",
      });
    }

    res.set("Content-Type", product.photo.contentType);
    res.send(product.photo.data);
  } catch (error) {
    console.error("Error fetching photo:", error);
    res.status(500).send({
      success: false,
      message: "Error fetching photo",
      error: error.message,
    });
  }
};

// ================= DELETE PRODUCT ================= //
export const deleteProductController = async (req, res) => {
  try {
    const { pid } = req.params;

    const product = await productModel.findByIdAndDelete(pid);

    if (!product) {
      return res.status(404).send({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).send({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).send({
      success: false,
      message: "Error deleting product",
      error: error.message,
    });
  }
};

// ================= FILTER PRODUCTS ================= //
export const productFiltersController = async (req, res) => {
  try {
    const { checked, radio } = req.body;
    let args = {};

    if (checked && checked.length > 0) {
      args.category = { $in: checked };
    }

    if (radio && radio.length === 2) {
      args.price = { $gte: Number(radio[0]), $lte: Number(radio[1]) };
    }

    const products = await productModel
      .find(args)
      .select("-photo")
      .populate("category")
      .sort({ createdAt: -1 });

    res.status(200).send({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    console.error("Error filtering products:", error);
    res.status(400).send({
      success: false,
      message: "Error filtering products",
      error: error.message,
    });
  }
};

// ================= PRODUCT COUNT ================= //
export const productCountController = async (req, res) => {
  try {
    const total = await productModel.estimatedDocumentCount();
    res.status(200).send({
      success: true,
      total,
    });
  } catch (error) {
    console.error("Error counting products:", error);
    res.status(400).send({
      success: false,
      message: "Error counting products",
      error: error.message,
    });
  }
};

// ================= PAGINATION ================= //
export const productListController = async (req, res) => {
  try {
    const perPage = 6;
    const page = req.params.page ? parseInt(req.params.page) : 1;

    if (page < 1) {
      return res.status(400).send({
        success: false,
        message: "Page number must be at least 1",
      });
    }

    const products = await productModel
      .find({})
      .select("-photo")
      .populate("category")
      .skip((page - 1) * perPage)
      .limit(perPage)
      .sort({ createdAt: -1 });

    res.status(200).send({
      success: true,
      page,
      perPage,
      products,
    });
  } catch (error) {
    console.error("Error in pagination:", error);
    res.status(400).send({
      success: false,
      message: "Error in pagination",
      error: error.message,
    });
  }
};

// ================= SEARCH PRODUCT ================= //
export const searchProductController = async (req, res) => {
  try {
    const { keyword } = req.params;

    if (!keyword || keyword.trim() === "") {
      return res.status(400).send({
        success: false,
        message: "Search keyword is required",
      });
    }

    const results = await productModel
      .find({
        $or: [
          { name: { $regex: keyword.trim(), $options: "i" } },
          { description: { $regex: keyword.trim(), $options: "i" } },
        ],
      })
      .select("-photo")
      .populate("category");

    res.status(200).send({
      success: true,
      count: results.length,
      products: results,
    });
  } catch (error) {
    console.error("Error searching products:", error);
    res.status(400).send({
      success: false,
      message: "Error searching products",
      error: error.message,
    });
  }
};

// ================= RELATED PRODUCTS ================= //
export const relatedProductController = async (req, res) => {
  try {
    const { pid, cid } = req.params;

    if (!pid || !cid) {
      return res.status(400).send({
        success: false,
        message: "Product ID and Category ID are required",
      });
    }

    const products = await productModel
      .find({
        category: cid,
        _id: { $ne: pid },
      })
      .select("-photo")
      .populate("category")
      .limit(3);

    res.status(200).send({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    console.error("Error fetching related products:", error);
    res.status(400).send({
      success: false,
      message: "Error fetching related products",
      error: error.message,
    });
  }
};

// ================= GET PRODUCTS BY CATEGORY ================= //
export const productCategoryController = async (req, res) => {
  try {
    const category = await categoryModel.findOne({ slug: req.params.slug });

    if (!category) {
      return res.status(404).send({
        success: false,
        message: "Category Not Found",
      });
    }

    const products = await productModel
      .find({ category: category._id })
      .populate("category");

    return res.status(200).send({
      success: true,
      category,
      products,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in category product API",
      error,
    });
  }
};
