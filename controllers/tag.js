'use strict';

const TagService = require('../Services/TagService');

const getTagByName = async (req, res) => {
  try {
    const tag = await TagService.getTagByNameWithArticles(req.params.name);
    if (!tag) {
      return res.status(404).json({ message: 'Tag not found.' });
    }
    return res.status(200).json({ tag });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = { getTagByName };
