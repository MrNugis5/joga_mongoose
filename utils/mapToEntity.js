const mapToEntity = (document) => {
    if (!document) {
        return null;
    }

    if (typeof document.toHexString === 'function') {
        return document.toHexString();
    }

    if (Array.isArray(document)) {
        return document.map(mapToEntity);
    }

    const plainDocument = typeof document.toObject === 'function'
        ? document.toObject({ virtuals: true })
        : document;

    if (!plainDocument || typeof plainDocument !== 'object' || !plainDocument._id) {
        return plainDocument;
    }

    const {_id, ...data} = plainDocument;
    const normalize = (value) => {
        if (Array.isArray(value)) {
            return value.map(mapToEntity);
        }
        if (value && typeof value === 'object' && value._id) {
            return mapToEntity(value);
        }
        return value;
    };

    return {
        ...Object.fromEntries(Object.entries(data).map(([key, value]) => [key, normalize(value)])),
        _id: _id.toString(),
        id: _id.toString(),
    };
};

module.exports = mapToEntity;