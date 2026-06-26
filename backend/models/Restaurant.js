import mongoose from 'mongoose';

const restaurantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a restaurant name'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
    },
    address: {
      type: String,
      required: [true, 'Please add an address'],
    },
    cuisine: {
      type: String,
      required: [true, 'Please add cuisine type(s)'],
    },
    image: {
      type: String,
      default: '', // Store image path or URL
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      default: 4.5,
    },
  },
  {
    timestamps: true,
  }
);

const Restaurant = mongoose.model('Restaurant', restaurantSchema);
export default Restaurant;
