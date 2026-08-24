const mongoose = require('mongoose'); //calling mongoose
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,  //compulsory
        unique: true
    },
    password: {
        type: String,
        required: trust
    },
    gender: {
        type: String,
        required: trust
    },
    hasATMCard: {
        type: Boolean,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['admin', 'user'],
        default: 'user'
    },
       
    timestamps: true // Date created and updated
});

//create model from schema
const User = mongose.model('User', UserSchema);