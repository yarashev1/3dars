import { Book} from "../models/book.model.js"
import { Category } from "../models/category.model.js";

export const getAllBooks = async( req,res)=>{
    const {search, page=1, limit=5, sortfield="-createdAt"} = req.query
    const filter = {};

    if(search) {
        filter.$or = [
            {
                title:{
                    $regex: search,
                    $options: "i",
                }
            },
            {
                description: {
                    $regex: search,
                    $options: "i"
                },
            },
            {
                author: {
                    $regex: search,
                    $options: "i"
                },
            },
        ]
    }
    const books = await Book.find(filter)
        .sort(sortfield)
          .skip((page-1) * limit)
          .limit(limit);

    const count = await Book.countDocuments(filter);    
        
    
    res.send({
        success: true,
        limit,
        page,
        totalCount: count,
        data: books
    });
}


export const createBook = async (req,res) => {
    const { title,
        description,
        price,
        quantity,
        total_pages,
        author,
        rating,
        category,
    }=req.body;

const book = new Book({
        title,
        description,
        price,
        quantity,
        total_pages,
        author,
        rating,
        category,

});

await book.save();

await Category.updateOne(
    { __di: category},
    {
        $push: {
            books:book._id
        },
    },
);


res.status(201).send({
    success: true,
    data: book,
});

};
     
