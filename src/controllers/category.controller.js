  import { Category } from "../models/category.model.js";

  export const getAllcategories = async (req,res) => {
    const categories = await Category.find().populate("books");

    res.send({
      success: true,
      data: categories,
    });
  };


   export const  createCategory = async (req,res) => {
    const {name} = req.body;

    const category = new Category({
      name,
    })

    await category.save();

    res.send({
      success: true,
      data: category
      });

  };

export const updatecategory = async (req,res) => {
  const {id} = req.paramis;
  const { name}= req.body;

  const fundedCategory = await Category.findById(id);
  if(!fundedCategory) {
    return res.status(404).json({
      success: false,
      message: "category topilmadi"
    });
  }

  await Category.updateOne({ _id : id}, {name});

  res.status(204).send();
};


export const deletecategory = async (req,res) => {
  const {id} = req.params;

  const fundedCategory = await Category.findById(id);

if(!fundedCategory) {
    return res.status(404).json({
      success: false,
      message: "category topilmadi"
    });
  }
  await Category.deleteOne({ _id: id });

  res.status(204).send();

  }

