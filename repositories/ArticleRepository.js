const Author = require('../models/Author');
const Tag = require('../models/Tag');
const mapToEntity = require('../utils/mapToEntity');

class ArticleRepository {
  constructor(ArticleModel) {
    this.Article = ArticleModel;
  }

  findAll = async () => mapToEntity(await this.Article.find().lean());

  findBySlug = async (slug) => mapToEntity(await this.Article.findOne({ slug })
    .populate({ path: 'author_id', model: Author, select: 'name' })
    .populate({ path: 'tags', model: Tag, select: 'name' })
    .lean());

  findById = async (id) => mapToEntity(await this.Article.findById(id).lean());

  create = async (articleData) => mapToEntity(await this.Article.create(articleData));

  updateById = async (id, changes) => {
    const result = await this.Article.updateOne({ _id: id }, { $set: changes }, {
      runValidators: true,
    });
    if (result.matchedCount === 0) {
      return null;
    }
    return mapToEntity(await this.Article.findById(id).lean());
  };

  deleteById = (id) => this.Article.deleteOne({ _id: id });

  count = (filter = {}) => this.Article.countDocuments(filter);
}

module.exports = ArticleRepository;