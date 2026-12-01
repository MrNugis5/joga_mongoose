const mongoose = require("mongoose");

const tagSchema = new mongoose.Schema({
    name: {type: String, required: true} 
}, {
    timestamps: true, autoCreate: false, autoIndex: false
} );

tagSchema.virtual("articles", {
    ref: "Article",
    localField: "_id",
    foreignField: "tags",
    justOne: false
});

tagSchema.set('toObject', { virtuals: true });
tagSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model("Tag", tagSchema)