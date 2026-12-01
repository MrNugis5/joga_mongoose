'use strict';

const ArticleService = require('../Services/ArticleService');

const getAllArticles = async (req, res) => {
    try {
        const articles = await ArticleService.getAllArticles();
        return res.status(200).json({ articles });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const getArticleCount = async (req, res) => {
    try {
        const count = await ArticleService.countArticles();
        return res.status(200).json({ count });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const getArticleBySlug = async (req, res) => {
    try {
        const article = await ArticleService.getArticleBySlug(req.params.slug);
        if (!article) {
            return res.status(404).json({ message: 'Article not found.' });
        }
        return res.status(200).json({ article });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAllArticles,
    getArticleCount,
    getArticleBySlug,
};
