const Article = require('../models/Article');
const ArticleRepository = require('../repositories/ArticleRepository');

class ArticleService {
	constructor(repository = new ArticleRepository(Article)) {
		this.repository = repository;
	}

	getAllArticles = () => this.repository.findAll();

	getArticleBySlug = (slug) => this.repository.findBySlug(slug);

	getArticleById = (id) => this.repository.findById(id);

	createArticle = (articleData) => this.repository.create({
		...articleData,
		published: articleData.published || new Date(),
	});

	updateArticle = (id, changes) => this.repository.updateById(id, changes);

	deleteArticle = async (id) => {
		const result = await this.repository.deleteById(id);
		return result.deletedCount > 0;
	};

	countArticles = (filter) => this.repository.count(filter);
}

module.exports = new ArticleService();
