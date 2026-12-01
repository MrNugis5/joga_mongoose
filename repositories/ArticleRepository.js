const Author = require('../models/Author');

class ArticleRepository {
  constructor(ArticleModel) {
    this.Article = ArticleModel;
  }

  findAll = async () => { 
    const articles = await this.Article.find().lean();
    return articles.map(article => ({
      ...article,
      id: article._id.toString(),
    }));
  };

  findBySlug = (slug) => this.Article.findOne({ slug }).populate({ path: 'author_id', model: Author, select: 'name' }).lean();

  findById = (id) => this.Article.findById(id).lean();

  create = (articleData) => this.Article.create(articleData);

  updateById = async (id, changes) => {
    const result = await this.Article.updateOne({ _id: id }, { $set: changes }, {
      runValidators: true,
    });
    if (result.matchedCount === 0) {
      return null;
    }
    return this.Article.findById(id).lean();
  };

  deleteById = (id) => this.Article.deleteOne({ _id: id });

  count = (filter = {}) => this.Article.countDocuments(filter);
}

module.exports = ArticleRepository;