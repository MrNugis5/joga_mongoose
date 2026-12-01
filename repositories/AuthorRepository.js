const Article = require('../models/Article');
const mapToEntity = require('../utils/mapToEntity');

class AuthorRepository {
	constructor(AuthorModel) {
		this.Author = AuthorModel;
	}

	findAll = async () => {
		const authors = await this.Author.find().sort({ name: 1 }).lean();
		return mapToEntity(authors);
	};

	findById = async (id) => mapToEntity(await this.Author.findById(id).populate("articles").lean());

	create = async (authorData) => mapToEntity(await this.Author.create(authorData));

	updateById = async (id, changes) => {
		const result = await this.Author.updateOne({ _id: id }, { $set: changes }, {
			runValidators: true,
		});
		if (result.matchedCount === 0) {
			return null;
		}
		return mapToEntity(await this.Author.findById(id).lean());
	};

	deleteById = (id) => this.Author.deleteOne({ _id: id });

	count = (filter = {}) => this.Author.countDocuments(filter);

	findByIdWithArticles = (id) => this.findById(id);
}

module.exports = AuthorRepository;
