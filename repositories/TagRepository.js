'use strict';

const Article = require('../models/Article');
const mapToEntity = require('../utils/mapToEntity');

class TagRepository {
  constructor(TagModel) {
    this.Tag = TagModel;
  }

  findAll = async () => mapToEntity(await this.Tag.find().sort({ name: 1 }).lean());

  findByNameWithArticles = async (name) => mapToEntity(await this.Tag.findOne({ name })
    .populate({
      path: 'articles',
      model: Article,
      options: { sort: { published: -1 } },
    })
    .lean());
}

module.exports = TagRepository;
