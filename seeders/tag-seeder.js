const Tag = require("../models/Tag");

const tags = [
    { name: "JavaScript" },
    { name: "Node.js" },
    { name: "Express" },
    { name: "MongoDB" },
    { name: "Mongoose" },
    { name: "React" },
    { name: "Vue.js" },
    { name: "Angular" },
    { name: "HTML" },
    { name: "CSS" }
];

module.exports = {
    async run() {
        for (const tag of tags) {
            await Tag.updateOne(
                { name: tag.name },
                { $setOnInsert: tag },
                { upsert: true }
            );
        }
    }
}; 