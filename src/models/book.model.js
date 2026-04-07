import mongoose from "mongoose";


const Bookschema = new mongoose.Schema(
    {
        title: {
            type:mongoose.SchemaTypes.String,
            minLength: [ 6,"kitob nomi 6 ta belgidan kam bo'lmasligi kerak"],
        },
      
        description: {
            type:mongoose.SchemaTypes.String,
            minLength: [ 10,"kitob ma'alumoti 10 ta belgidan kam bo'lmasligi kerak"],
        },
      
        
        author: {
            type:mongoose.SchemaTypes.String,
            minLength: [ 4,"kitob muallifi 4 ta belgidan kam bo'lmasligi kerak"],
        },
        price: {
            type: mongoose.SchemaTypes.Number,
            min: 10000, // [10000, "kamida 1000 b'lishi kerak"]
            max:300000,
            default:1000

        },
        total_pages: {
            type: mongoose.SchemaTypes.Number,
            min: 10, 
            max:1000,
            

        },
        quantitiy: {
            type: mongoose.SchemaTypes.Number,
            min: 1,
            max:500,
            default:1

        },
        rating: {
            type: mongoose.SchemaTypes.Number,
            min: 0,
            max:[5,"Ranting 5 dan oshmasligi kerak"],
            default: 1
        },
        category :{
            type: mongoose.SchemaTypes.ObjectId,
            ref: "Category"
        }
    },
    {
        versionKey: false,
        collection: "books",
        timestamps: true,
    },
);


 export const Book = mongoose.model("Book",Bookschema)