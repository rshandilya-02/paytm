import { User } from "../schema/userSchema.js";
import { Token } from "../schema/TokenSchema.js";
import * as crypto from 'crypto';

// const bcrypt = require('bcrypt');
// const jwt = require('jsonwebtoken');

import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { transporter } from "../utils/mailSender.js";
import mongoose from "mongoose";
import { Account } from "../schema/accountSchema.js";


export const register = async (req, res) => {
    console.log('req ', req.body);
    console.log('req body ', req.body);
    const { firstName, lastName, email, password } = req.body;

    
    if (!firstName || !lastName || !email || !password) return;

    const salt = 10; 

    try {
        
        const hashedPassword = await bcrypt.hash(password, salt);
        console.log('hashed password ', hashedPassword);

        const checkExistingUser = await User.findOne({
            email: email
        });
        if (checkExistingUser) {
            return res.status(501).json({
                message: "user already exists"
            })
        }
        const newUser = await User.create({
            firstName,
            lastName,
            email,
            password: hashedPassword
        });
        console.log('new user is ', newUser);
        const seedAccount = await Account.create({
            userId: newUser._id,
            balance: 1000
        });
        console.log('account seeded ', seedAccount);
        return res.json({
            status: 200,
            message: "user created successfully",
            id: newUser._id,
            user: newUser
        });

        
    } catch (error) {
        
        return res.status(503).json(
            {
                "message": "user registration failed",
                "errorMsg": error.message
            }
        )
    };

};

export const signin = async (req, res) => {
    console.log('req is ', req);
    console.log('inside signin',req.body);
    const { email, password } = req.body;
    console.log('one',email);
    if (!email || !password) return; 
    console.log('tow',email);


    try {
        console.log('ready to make user call',email);
        const user = await User.findOne({
            email:email
        });
        if (!user) return res.status(504).json({
            message: "no such user exists"
        });
        console.log('user is ', user);
        const user_email = user.email; 
        const user_hashedPassword = user.password;

        const match = await bcrypt.compare(password, user_hashedPassword);
        const accessToken = await jwt.sign(JSON.stringify(user), process.env.TOKEN_SECRET);

        if (match) {
           return res.json({
               status: 200,
               token: accessToken
            })
        } else {
            res.json({
                status: 500,
                message: "invalid password"
            })
        }
        
    } catch (error) {
        console.log('error is ', error);
        return res.json({
            status: 503,
            error: error.message,
            message: "signin failed"
            
        })
    }

}

export const resetPassword = async (req, res) => {
    const { email } = req.body; 
    if (!email) return res.json({
        status: "502",
        message: "email field missing"
    });

    try {

        const user = User.findOne({
            email: email
        });

        if (!user) {
            throw new Error("user doesnot exist");
        };
        console.log('request ,',req);
        const token = req.headers["authorization"];
        if (!token) return; 

        const matchToken = await jwt.verify(token, process.env.TOKEN_SECRET);
        if (!matchToken) return res.status(504).json({
            message: "invalid token "
        });

        const resetToken = crypto.randomBytes(32).toString('hex');
        const response = await Token.create({
            token: resetToken,
            email: email
        });

        console.log('pr ', process.env.APP_EMAIL);
        console.log('or ', process.env.GOOGLE_APP_PASSWORD);
        console.log('transporter is ', transporter);
        await transporter.sendMail(
            {
                from: process.env.APP_EMAIL,
                to: "shandilya.rishabh117@gmail.com",
                subject: "Test message",
                text: `I hope this message gets delivered! ${resetToken}`,
            },
            (err, info) => {
                if (err) {
                    console.error(err);
                    return;
                }
                console.log(info.envelope);
                console.log(info.messageId);
            }
        );

        return res.status(200).json({
            message: "reset otp sent"
        })
        
    } catch (error) {
        console.log('error message ', error.message);
    }
} 

export const updatePassword = async (req, res) => {
    const { otp, newPassword, confirmPassword, email } = req.body;
    if (newPassword !== confirmPassword) return res.status(502).json({
        message: "password doesnot match",
    });

    try {
        const token = await Token.findOne({
            token: otp,
            email: email
        }).sort({ createdAt: -1 });
        
        if (!token) return res.status(503).json({
            message: "token not found"
        });

        if (token.token !== otp) return res.status(503).json({
            message: "invalid token"
        });
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        const data = await User.findOneAndUpdate({
            email: email
        }, {
            $set: { password: hashedPassword }
        }, {
            new: true
        });

        console.log('data updated ', data);
        return res.status(200).json({
            message: "password updated successfully"
        })
    } catch (error) {
        console.log(error.message);
        return res.status(402).json({
            "message": error.message,
            err: error
        })
    }
};




export const bulkSearch = async (req, res) => {
    const filterName = req.query.params || '';
    console.log('filterName is ', filterName);
    // const firstName = filterName.firstName || '';
    // const lastName = filterName.lastName || '';

    try {
        const users = await User.find({
            $or: [{
                firstName: {
                    $regex: filterName
                }
            },
            {
                lastName: {
                    $regex: filterName
                }
            },
            {
                email: {
                    $regex: filterName
                }
                }
            ]
        });
        console.log('users is ', users);
        return res.status(200).json({
            message: "bulk list fetched successfully",
            data: users.map((user) => ({
                firstName: user.firstName,
                lastName: user.lastName,
                _id: user._id,
                email: user.email
            }))
        });

    } catch (error) {
        console.error('error message ', error);
        return res.status(403).json({
            message: "error in bulk date fetching",
            err: err.message
        })
    }

};
    
export const sendTransaction = async (req, res) => {
    const { from, to, amount } = req.body; 

    if (!from || !to || !amount) return; 

    let session = await mongoose.startSession();

    session.startTransaction();

    const checkUser1 = await User.findOne({
        email: from
    });
    if (!checkUser1) session.abortTransaction();

    const checkUser2 = await User.findOne({
        email: to
    });

    if (!checkUser2) session.abortTransaction();

    //validate if user1 has enough money to send 

    const currentBalance = await Account.findOne({
        userId: checkUser1._id
    });
    if (currentBalance < amount) {
        session.abortTransaction();
        return res.status(502).json({
            message: "not enough balance"
        });
    };

    //deduct from user1 
    const deductBalance = await Account.findOneAndUpdate({
        userId: checkUser1._id,
    }, {
        $inc: {balance: amount}
    });

    //increase the balance
    const increaseBalance = await Account.findOneAndUpdate({
        userId: checkUser2._id
    }, {
        $inc: {balance: -amount}
    });

    session.commitTransaction();
    session.endSession();

    return res.json({
        status: 200,
        message: "transaction successfull"
    });

}
    
export default { signin, register, updatePassword, resetPassword, bulkSearch };



//catch ----> there's an issue , anyone can sendMoney using any people token , and its a big problem , so fetch the userId from token and then using that userId , make the payment , not usign some other credentials like email or password\
