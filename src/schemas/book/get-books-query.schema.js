import Joi from "joi";

const allowedLimits = [5, 10, 15, 20];

const allowedSortFields = [
  "createdAt",
  "rating",
  "quantity",
  "-createdAt",
  "-rating",
  "-quantity",
];

export const GetBooksQuerySchema = Joi.object({
  search: Joi.string(),
  minPrice: Joi.number().min(1000),
  maxPrice: Joi.number().min(1000),
  minRating: Joi.number().min(1),
  maxRating: Joi.number().min(1).max(5),
  page: Joi.number().min(1).integer(),
  limit: Joi.number().valid(...allowedLimits),
  sortField: Joi.string().valid(...allowedSortFields),
}).required();