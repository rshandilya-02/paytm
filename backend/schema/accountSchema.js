import mongoose from "mongoose";
import { User } from "./userSchema.js";

export const accountScheme = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    balance: {
        type: Number,
        required: true
    }
});

export const Account = mongoose.model('Accounts', accountScheme);

