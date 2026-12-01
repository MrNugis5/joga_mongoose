'use strict';

const mongoose = require('mongoose');
const AuthorService = require('../Services/AuthorService');

const getAllAuthors = async (req, res) => {
  try {
    const authors = await AuthorService.getAllAuthors();
    return res.status(200).json({ authors });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getAuthorCount = async (req, res) => {
  try {
    const count = await AuthorService.countAuthors();
    return res.status(200).json({ count });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getAuthorById = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: 'Author id must be a valid MongoDB ObjectId.' });
  }

  try {
    const author = await AuthorService.getAuthorById(id);

    if (!author) {
      return res.status(404).json({ message: 'Author not found.' });
    }

    return res.status(200).json({ author: author.toJSON() });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = { getAllAuthors, getAuthorCount, getAuthorById };
