'use strict';

const Tag = require('../models/Tag');
const TagRepository = require('../repositories/TagRepository');

class TagService {
  constructor(repository = new TagRepository(Tag)) {
    this.repository = repository;
  }

  getTagByNameWithArticles = (name) => this.repository.findByNameWithArticles(name);
}

module.exports = new TagService();
