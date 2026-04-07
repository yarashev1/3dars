import mongoose from "mongoose";

const CategorySchema = new  mongoose.Schema(
    {
        name: {
            type: mongoose.SchemaTypes.String,
            minLength: [4, "Eng kamida 4 ta uzunlikkga ega bo'lsin"],
            unique: [true,"kategorya nomi takrorlanishi mumkin emas"],

        },
        books: [
            {
                type: mongoose.SchemaTypes.ObjectId,
                ref: "Book",
            },
        ],
      },
    {
        collection: "categories",
        timestamps: true,
    },
);

export const Category = new mongoose.model(`Category`, CategorySchema)