import mongoose from "mongoose";

const user = new mongoose.Schema({
    firstName: {
        type: String,
        trim: true,
        required:true
    },
    lastName: String,
    email: {
        type: String,
        trim: true,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    profileImage: String
});

export const User = mongoose.model('User', user);