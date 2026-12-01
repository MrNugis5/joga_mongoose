const mapToEntity = (document) => {
    if (!document) {
        return null;
    }

    const {_id, ...data} = document;

    return {
        ...data,
        _id: _id.toString(),
        id: _id.toString(),
    };
};

module.exports = mapToEntity;