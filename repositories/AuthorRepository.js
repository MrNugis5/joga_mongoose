const Article = require('../models/Article');

class AuthorRepository {
	constructor(AuthorModel) {
		this.Author = AuthorModel;
	}

	findAll = () => this.Author.find().sort({ name: 1 }).lean();

	findById = (id) => this.Author.findById(id).populate({
		path: 'articles',
		model: Article,
		options: { sort: { _id: 1 } },
	});

	create = (authorData) => this.Author.create(authorData);

	updateById = async (id, changes) => {
		const result = await this.Author.updateOne({ _id: id }, { $set: changes }, {
			runValidators: true,
		});
		if (result.matchedCount === 0) {
			return null;
		}
		return this.Author.findById(id).lean();
	};

	deleteById = (id) => this.Author.deleteOne({ _id: id });

	count = (filter = {}) => this.Author.countDocuments(filter);
}

module.exports = AuthorRepository;
