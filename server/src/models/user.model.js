import mongoose from "mongoose";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },

        email: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },

        password: {
            type: String,
            required: true,
        },

        avatar: {
            type: String,
            default: "",
        },

        bio: {
            type: String,
            default: "",
        },

        skills: [
            {
                type: String,
            },
        ],

        socialLinks: {
            github: {
                type: String,
                default: "",
            },

            linkedin: {
                type: String,
                default: "",
            },

            twitter: {
                type: String,
                default: "",
            },

            website: {
                type: String,
                default: "",
            },
        },

        followers: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
            },
        ],

        following: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
            },
        ],
    },
    {
        timestamps: true,
    }
);

userSchema.pre("save", function(){
    if (!this.isModified("password")) return;
    this.password = bcrypt.hashSync(this.password, 10);
});

userSchema.methods.comparePassword = function(pw){
    return bcrypt.compareSync(pw, this.password);
}

userSchema.methods.generateJWT = function(){
    const token = jwt.sign({
        id: this._id
    }, process.env.JWT_SECRET, {expiresIn: "1h"})

    return token;
}



const UserModel = mongoose.model("User", userSchema);

export default UserModel;
