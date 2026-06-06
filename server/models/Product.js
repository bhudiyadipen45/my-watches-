import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required.'],
      trim: true,
      minlength: [2, 'Product name must be at least 2 characters.'],
    },
    brand: {
      type: String,
      required: [true, 'Brand is required.'],
      trim: true,
      minlength: [2, 'Brand must be at least 2 characters.'],
    },
    category: {
      type: String,
      required: [true, 'Category is required.'],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Price is required.'],
      min: [1, 'Price must be greater than zero.'],
    },
    stock: {
      type: Number,
      required: [true, 'Stock is required.'],
      min: [0, 'Stock cannot be negative.'],
    },
    rating: {
      type: Number,
      required: [true, 'Rating is required.'],
      min: [0, 'Rating cannot be less than 0.'],
      max: [5, 'Rating cannot be more than 5.'],
    },
    badge: {
      type: String,
      required: [true, 'Badge is required.'],
      trim: true,
    },
    movement: {
      type: String,
      required: [true, 'Movement is required.'],
      trim: true,
    },
    caseSize: {
      type: String,
      required: [true, 'Case size is required.'],
      trim: true,
    },
    waterResistance: {
      type: String,
      required: [true, 'Water resistance is required.'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required.'],
      trim: true,
      minlength: [10, 'Description must be at least 10 characters.'],
    },
    image: {
      type: String,
      required: [true, 'Product image URL is required.'],
      trim: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      versionKey: false,
      transform(_doc, ret) {
        ret.id = ret._id.toString();
        delete ret._id;
        return ret;
      },
    },
  },
);

const Product = mongoose.models.Product || mongoose.model('Product', productSchema);

export default Product;
