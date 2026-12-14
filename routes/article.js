const express = require('express');
const router = express.Router();
const articleController = require('../controllers/article');
const adminArticleController = require('../controllers/admin/article');

router.get('/admin/article/edit/:id', adminArticleController.getArticleForEdit);
router.post('/admin/article/edit/:id', adminArticleController.updateArticle);
router.put('/admin/article/edit/:id', adminArticleController.updateArticle);
router.post('/admin/article/delete/:id', adminArticleController.deleteArticle);
router.delete('/admin/article/:id', adminArticleController.deleteArticle);

router.post('/admin/article/create', adminArticleController.createArticle);
router.post('/admin/articles/create', adminArticleController.createArticle);

router.get('/articles/count', articleController.getArticleCount);
router.get('/', articleController.getAllArticles);
router.get('/articles/:slug', articleController.getArticleBySlug);

module.exports = router;
