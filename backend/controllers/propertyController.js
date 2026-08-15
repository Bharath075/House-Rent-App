const { validationResult } = require('express-validator');
const Property = require('../models/Property');

// @route  GET /api/properties
// Public - only approved & available listings, with filters + pagination + sorting
exports.getProperties = async (req, res, next) => {
  try {
    const {
      city,
      minPrice,
      maxPrice,
      type,
      bedrooms,
      bathrooms,
      furnishing,
      featured,
      search,
      page = 1,
      limit = 12,
      sort = '-createdAt',
    } = req.query;

    const filter = { status: 'approved', isAvailable: true };

    if (city) filter['location.city'] = { $regex: city.trim(), $options: 'i' };
    if (type) filter.type = type;
    if (furnishing) filter.furnishing = furnishing;
    if (featured === 'true' || featured === true) filter.featured = true;
    if (bedrooms) filter.bedrooms = { $gte: Number(bedrooms) };
    if (bathrooms) filter.bathrooms = { $gte: Number(bathrooms) };

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    if (search && search.trim()) {
      const searchRegex = { $regex: search.trim(), $options: 'i' };
      filter.$or = [
        { title: searchRegex },
        { description: searchRegex },
        { 'location.city': searchRegex },
        { 'location.address': searchRegex },
        { 'location.state': searchRegex },
        { type: searchRegex },
      ];
    }

    // Determine sort options
    let sortQuery = { createdAt: -1 };
    if (sort === 'price-asc' || sort === 'price_asc') {
      sortQuery = { price: 1 };
    } else if (sort === 'price-desc' || sort === 'price_desc') {
      sortQuery = { price: -1 };
    } else if (sort === 'rating-desc' || sort === 'rating') {
      sortQuery = { rating: -1, createdAt: -1 };
    } else if (sort === 'oldest') {
      sortQuery = { createdAt: 1 };
    } else if (typeof sort === 'string' && sort.startsWith('-') || typeof sort === 'string' && sort.length > 0) {
      sortQuery = sort;
    }

    const pageNum = Math.max(1, Number(page));
    const limitNum = Math.max(1, Math.min(100, Number(limit)));
    const skip = (pageNum - 1) * limitNum;

    const [properties, total] = await Promise.all([
      Property.find(filter)
        .populate('owner', 'name email phone')
        .sort(sortQuery)
        .skip(skip)
        .limit(limitNum),
      Property.countDocuments(filter),
    ]);

    res.json({
      properties,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum) || 1,
    });
  } catch (err) {
    next(err);
  }
};

// @route  GET /api/properties/featured
// Public - get featured properties for homepage
exports.getFeaturedProperties = async (req, res, next) => {
  try {
    const limit = Number(req.query.limit) || 6;
    const properties = await Property.find({
      status: 'approved',
      isAvailable: true,
      featured: true,
    })
      .populate('owner', 'name email phone')
      .sort({ rating: -1, createdAt: -1 })
      .limit(limit);

    // If fewer than limit, fetch highest rated approved properties
    if (properties.length < limit) {
      const moreProperties = await Property.find({
        status: 'approved',
        isAvailable: true,
        _id: { $nin: properties.map((p) => p._id) },
      })
        .populate('owner', 'name email phone')
        .sort({ rating: -1, createdAt: -1 })
        .limit(limit - properties.length);

      return res.json([...properties, ...moreProperties]);
    }

    res.json(properties);
  } catch (err) {
    next(err);
  }
};

// @route  GET /api/properties/similar/:id
// Public - get similar properties based on city and type
exports.getSimilarProperties = async (req, res, next) => {
  try {
    const current = await Property.findById(req.params.id);
    if (!current) return res.status(404).json({ message: 'Property not found' });

    const similar = await Property.find({
      _id: { $ne: current._id },
      status: 'approved',
      isAvailable: true,
      $or: [
        { 'location.city': current.location.city },
        { type: current.type },
      ],
    })
      .populate('owner', 'name email phone')
      .limit(4);

    res.json(similar);
  } catch (err) {
    next(err);
  }
};

// @route  GET /api/properties/:id
exports.getPropertyById = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id).populate(
      'owner',
      'name email phone'
    );
    if (!property) return res.status(404).json({ message: 'Property not found' });
    res.json(property);
  } catch (err) {
    next(err);
  }
};

// @route  POST /api/properties
// Private (any authenticated user can list a property; goes to pending)
exports.createProperty = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const property = await Property.create({
      ...req.body,
      owner: req.user._id,
      status: 'pending',
    });

    res.status(201).json(property);
  } catch (err) {
    next(err);
  }
};

// @route  PUT /api/properties/:id
// Private - owner or admin only
exports.updateProperty = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property not found' });

    const isOwner = property.owner.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to edit this property' });
    }

    // Non-admins editing content should reset status back to pending for re-approval
    const updates = { ...req.body };
    if (req.user.role !== 'admin') {
      delete updates.status;
      property.status = 'pending';
    }

    Object.assign(property, updates);
    await property.save();
    res.json(property);
  } catch (err) {
    next(err);
  }
};

// @route  DELETE /api/properties/:id
// Private - owner or admin only
exports.deleteProperty = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property not found' });

    const isOwner = property.owner.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this property' });
    }

    await property.deleteOne();
    res.json({ message: 'Property deleted' });
  } catch (err) {
    next(err);
  }
};

// @route  GET /api/properties/mine/list
// Private - properties owned by the logged in user
exports.getMyProperties = async (req, res, next) => {
  try {
    const properties = await Property.find({ owner: req.user._id }).sort('-createdAt');
    res.json(properties);
  } catch (err) {
    next(err);
  }
};

