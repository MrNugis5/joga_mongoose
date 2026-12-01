const Article = require('../models/Article');
const mapToEntity = require('../utils/mapToEntity');

class AuthorRepository {
	constructor(AuthorModel) {
		this.Author = AuthorModel;
	}

	findAll = async () => {
		const authors = await this.Author.find().sort({ name: 1 }).lean();
		return authors.map(mapToEntity);
	};

	findById = async (id) => mapToEntity(await this.Author.findById(id).populate("articles").lean());

	create = (authorData) => this.Author.create(authorData);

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

    findByIdWithArticles = async (id) => {
        if (!mongoose.IsObjectIdOrHexString(id)) {
            return null;
        }
        return mapToEntity(await this.Author.findById(id).populate("articles").lean());
    };
}

module.exports = AuthorRepository;
