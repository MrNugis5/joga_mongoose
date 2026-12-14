'use strict';

const mongoose = require('mongoose');
const ArticleService = require('../../Services/ArticleService');
const AuthorService = require('../../Services/AuthorService');

const createArticle = async (req, res) => {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({ message: 'Article data must be provided as a JSON object.' });
  }

  const { name, slug, image, body, author_id, tags = [] } = req.body;
  const requiredTextFields = [name, slug, image, body];
  if (
    !requiredTextFields.every((value) => typeof value === 'string' && value.trim()) ||
    !mongoose.isObjectIdOrHexString(author_id) ||
    !Array.isArray(tags) ||
    !tags.every((tagId) => mongoose.isObjectIdOrHexString(tagId))
  ) {
    return res.status(400).json({ message: 'Invalid article data.' });
  }

  try {
    const article = await ArticleService.createArticle({
      name,
      slug,
      image,
      body,
      author_id,
      tags,
    });

    return res.status(201).json({ message: 'Article created successfully', article });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'An article with this slug already exists.' });
    }
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: error.message });
  }
};

const updateArticle = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: 'Article id must be a valid MongoDB ObjectId.' });
  }

  if (req.method === 'GET') {
    try {
      const [article, authors] = await Promise.all([
        ArticleService.getArticleById(id),
        AuthorService.getAllAuthors(),
      ]);

      if (!article) {
        return res.status(404).json({ message: 'Article not found.' });
      }

      return res.status(200).json({ article, authors });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }

  if (req.method === 'POST') {
    try {
      const article = await ArticleService.updateArticle(id, req.body);
      if (!article) {
        return res.status(404).json({ message: 'Article not found.' });
      }
      return res.status(200).json({ message: 'Article updated successfully' });
    } catch (error) {
      return res.status(400).json({ message: error.message });
    }
  }

  return res.status(405).json({ message: 'Method not allowed.' });
};

const deleteArticle = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: 'Article id must be a valid MongoDB ObjectId.' });
  }

  try {
    const deleted = await ArticleService.deleteArticle(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Article not found.' });
    }

    return res.status(200).json({ message: 'Article deleted successfully', id });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createArticle,
  updateArticle,
  deleteArticle,
};
