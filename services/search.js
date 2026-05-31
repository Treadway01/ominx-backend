const { getDB } = require('../db/mongodb');

const searchWebsites = async (query) => {
  try {
    const db = getDB();
    const collection = db.collection('websites');

    const keywords = query.toLowerCase().split(' ');

    const results = await collection.find({
      $or: [
        { title: { $regex: keywords.join('|'), $options: 'i' } },
        { content: { $regex: keywords.join('|'), $options: 'i' } },
      ],
    }).limit(10).toArray();

    return results.map((site) => ({
      title: site.title,
      url: site.url,
      content: site.content.substring(0, 150) + '...',
    }));
  } catch (error) {
    console.error('Search error:', error);
    return [];
  }
};

module.exports = { searchWebsites };