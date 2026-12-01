const Article = require('../models/Article');
const Tag = require('../models/Tag');

module.exports = {
    async run() {
        const cssTag = await Tag.findOne({ name: 'CSS' });
        if (!cssTag) {
            throw new Error('Run TagSeeder before ArticleTagSeeder');
        }

        await Article.updateOne(
            { slug: 'introduction-to-ashtanga' },
            { $addToSet: { tags: cssTag._id } }
        );
    }
};