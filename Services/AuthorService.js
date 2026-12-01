const Author = require('../models/Author');
const AuthorRepository = require('../repositories/AuthorRepository');

class AuthorService {
	constructor(repository = new AuthorRepository(Author)) {
		this.repository = repository;
	}

	getAllAuthors = () => this.repository.findAll();

	getAuthorById = (id) => this.repository.findById(id);

	createAuthor = (authorData) => this.repository.create(authorData);

	updateAuthor = (id, changes) => this.repository.updateById(id, changes);

	deleteAuthor = async (id) => {
		const result = await this.repository.deleteById(id);
		return result.deletedCount > 0;
	};

	countAuthors = (filter) => this.repository.count(filter);
}

module.exports = new AuthorService();
