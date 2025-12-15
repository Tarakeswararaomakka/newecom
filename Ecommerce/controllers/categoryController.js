// import CategoryModel from "../models/CategoryModel.js"
// import slugify from "slugify"

// export const createCategoryController = async(req,res)=>{
//     try {
//         const {name} = req.body
//         if(!name){
//             return res.status(401).send({message:"Name is required"})
//         }
//         const existingCategory = await CategoryModel.findOne({name})
//         if(existingCategory){
//             return res.status(200).send({
//                 success:true,
//                 message:'Category Already Exists'
//             })
//         }
        
//         const category = await new CategoryModel({name,slug:slugify(name)}).save();
//         res.status(201).send({
//             success:true,
//             message:"new category created",
//             category
//         })
//     } catch (error) {

//         console.log(error)
//         res.send(500).send({
//             success:false,
//             error,
//             message:'Error in Category'
        
//     })
        
//     }

// }

// //update category

// export  const updateCategoryController = async(req,res)=>{
//     try {
//         const {name} = req.body
//         const {id} = req.params
//         const category = await CategoryModel.findByIdAndUpdate(id,{name,slug:slugify(name)},{new:true})
//         res.status(200).send({
//             success:true,
//             message:'Category Updated Successfully',
//             category,
//         })
//     } catch (error) {
//         console.log(error)
//         res.status(500).send({
//             success:false,
//             error,
//             message:"Error While Category"
//         })
        
//     }

// }

// //getAll categories

// // export const categoryController = async ()=>{
// // try {

// //     const category = await CategoryModel.find({})
// //     res.staus(200).send({
// //         success:true,
// //         message:"All Categories List",
// //         category,
// //     })
    
// // } catch (error) {
// //     console.log(error);
// //     res.status(500).send({
// //         success:false,
// //         error,
// //         message :"Error while getting All Categories"
// //     })
    
// // }


// // }


// export const getCategoryController = async (req, res) => {
//   try {
//     const categories = await CategoryModel.find({});
//     res.status(200).send({
//       success: true,
//       message: "All Categories List",
//       categories,
//     });
//   } catch (error) {
//     console.log(error);
//     res.status(500).send({
//       success: false,
//       message: "Error in getting category",
//       error,
//     });
//   }
// };








// //single category controller






// export const singleCategoryController = async(req,res)=>{
    


// try {
   
//     const category = await CategoryModel.findOne({slug:req.params.slug});
//     res.status(200).send({
//         success:true,
//         message:'Get Single Category Successfully',
//         category,

//     })
// } catch (error) {
//     console.log(error);
//     res.status(500).send({
//         success:false,
//         error,
//         message:"Error while getting Single Category"
//     })
    
// }
// }


// //delete category

// export const deleteCategoryController = async (req,res)=>{
//     try {
//         const {id} = req.params
//         await CategoryModel.findByIdAndDelete()
//         res.status(200).send({
//             success:true,
//             message:"Category Deleted Successfully",
//         })
//     } catch (error) {
//         console.log(error);
//         res.status(500).send({
//             success:false,
//             message:'Error while deleting category',
//             error
//         })

        
//     }

// }


// File: controllers/categoryController.js

import CategoryModel from "../models/CategoryModel.js";
import slugify from "slugify";

// Create Category
export const createCategoryController = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(401).send({ message: "Name is required" });
    }
    const existingCategory = await CategoryModel.findOne({ name });
    if (existingCategory) {
      return res.status(200).send({
        success: true,
        message: 'Category Already Exists'
      });
    }

    const category = await new CategoryModel({ name, slug: slugify(name) }).save();
    res.status(201).send({
      success: true,
      message: "New category created",
      category
    });
  } catch (error) {
    console.log(error);
    // FIX: Correct way to send status and response
    res.status(500).send({
      success: false,
      error,
      message: 'Error in Category creation'
    });
  }
};

// Update Category
export const updateCategoryController = async (req, res) => {
  try {
    const { name } = req.body;
    const { id } = req.params;
    const category = await CategoryModel.findByIdAndUpdate(
      id,
      { name, slug: slugify(name) },
      { new: true }
    );
    res.status(200).send({
      success: true,
      message: 'Category Updated Successfully',
      category,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      error,
      message: "Error While Updating Category"
    });
  }
};

// Get All Categories
// export const getCategoryController = async (req, res) => {
//   try {
//     const categories = await CategoryModel.find({});
//     res.status(200).send({
//       success: true,
//       message: "All Categories List",
//       categories,
//     });
//   } catch (error) {
//     console.log(error);
//     res.status(500).send({
//       success: false,
//       message: "Error in getting category",
//       error,
//     });
//   }
// };

// From controllers/categoryController.js
export const getCategoryController = async (req, res) => {
  try {
    const categories = await CategoryModel.find({}); // <--- The error is likely here
    res.status(200).send({ 
      success: true,
      message: "All Categories List",
      categories,
    });
  } catch (error) {
    console.log(error); // This console log will show the specific database error
    res.status(500).send({
      success: false,
      message: "Error in getting category",
      error,
    });
  }
};

// Get Single Category
export const singleCategoryController = async (req, res) => {
  try {
    // Finds category by slug passed in the URL params
    const category = await CategoryModel.findOne({ slug: req.params.slug });
    res.status(200).send({
      success: true,
      message: 'Get Single Category Successfully',
      category,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      error,
      message: "Error while getting Single Category"
    });
  }
};

// Delete Category
export const deleteCategoryController = async (req, res) => {
  try {
    const { id } = req.params;
    // FIX: Must pass the id to findByIdAndDelete
    await CategoryModel.findByIdAndDelete(id); 
    res.status(200).send({
      success: true,
      message: "Category Deleted Successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: 'Error while deleting category',
      error
    });
  }
};