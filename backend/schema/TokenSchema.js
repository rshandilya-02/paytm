import mongoose from "mongoose";


const tokenSchema = new mongoose.Schema({
    token: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now,
        expires: '5m'
    }
}); 

export const Token = mongoose.model('Token', tokenSchema);