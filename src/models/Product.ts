import mongoose from 'mongoose';



const ProductSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    image: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true,
    },
    featured: {
        type: Boolean,
        default: false,
    },
    rating: {
        type: Number,
        default: 0,
    },
    features: [{
        type: String,
    }],
}, {
    timestamps: true,
});

export default mongoose.models.ProductModel || mongoose.model('Product', ProductSchema);
