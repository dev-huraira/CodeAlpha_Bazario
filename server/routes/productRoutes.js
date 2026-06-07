import express from 'express';
import Product from '../models/Product.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

const validateProduct = (req, isUpdate = false, existingProduct = null) => {
  const errors = [];
  const allowedCategories = [
    'Electronics',
    'Smartphones',
    'Computers',
    'Fashion',
    'Home',
    'Sports',
    'Beauty',
    'Books'
  ];

  // Coerce price, originalPrice, stock if they are strings representing numbers
  if (req.body.price !== undefined) {
    const p = Number(req.body.price);
    if (!isNaN(p)) {
      req.body.price = p;
    }
  }
  if (req.body.originalPrice !== undefined) {
    const op = Number(req.body.originalPrice);
    if (!isNaN(op)) {
      req.body.originalPrice = op;
    }
  }
  if (req.body.stock !== undefined) {
    const s = Number(req.body.stock);
    if (!isNaN(s)) {
      req.body.stock = s;
    }
  }

  const { name, price, originalPrice, category, stock } = req.body;

  // 1. name validation
  if (!isUpdate || name !== undefined) {
    if (name === undefined || typeof name !== 'string' || name.trim() === '') {
      errors.push('Name must not be empty');
    }
  }

  // 2. price validation
  if (!isUpdate || price !== undefined) {
    if (price === undefined || typeof price !== 'number' || price <= 0 || isNaN(price)) {
      errors.push('Price must be a positive number');
    }
  }

  // 3. originalPrice validation
  if (!isUpdate || originalPrice !== undefined) {
    if (originalPrice === undefined || typeof originalPrice !== 'number' || isNaN(originalPrice)) {
      errors.push('Original price must be a number');
    }
  }

  // 4. originalPrice >= price validation
  const finalPrice = price !== undefined ? price : (existingProduct ? existingProduct.price : undefined);
  const finalOriginalPrice = originalPrice !== undefined ? originalPrice : (existingProduct ? existingProduct.originalPrice : undefined);

  if (finalPrice !== undefined && finalOriginalPrice !== undefined && typeof finalPrice === 'number' && typeof finalOriginalPrice === 'number') {
    if (finalOriginalPrice < finalPrice) {
      errors.push('Original price must be greater than or equal to price');
    }
  }

  // 5. category validation
  if (!isUpdate || category !== undefined) {
    if (category === undefined || !allowedCategories.includes(category)) {
      errors.push('Category must be one of the allowed values');
    }
  }

  // 6. stock validation
  if (!isUpdate || stock !== undefined) {
    if (stock === undefined || typeof stock !== 'number' || !Number.isInteger(stock) || stock < 0) {
      errors.push('Stock must be a non-negative integer');
    }
  }

  return errors;
};


/**
 * @route   GET /api/products
 * @desc    Get all active products with search, filter, sort, and pagination
 * @access  Public
 */
router.get('/', async (req, res, next) => {
  try {
    const {
      category,
      search,
      brand,
      sort,
      minPrice,
      maxPrice,
      freeShipping,
      rating,
      includeInactive
    } = req.query;

    // Build the query object (always filtering for active products by default)
    const filter = {};
    if (includeInactive !== 'true') {
      filter.isActive = true;
    }

    // category exact match
    if (category) {
      filter.category = category;
    }

    // brand exact match
    if (brand) {
      filter.brand = brand;
    }

    // search name using case-insensitive regex
    if (search) {
      filter.name = { $regex: search, $options: 'i' };
    }

    // free shipping boolean check
    if (freeShipping !== undefined) {
      filter.freeShipping = freeShipping === 'true' || freeShipping === true;
    }

    // rating greater than or equal to
    if (rating) {
      filter.rating = { $gte: Number(rating) };
    }

    // price range filter
    if (minPrice !== undefined || maxPrice !== undefined) {
      filter.price = {};
      if (minPrice !== undefined && minPrice !== '') {
        filter.price.$gte = Number(minPrice);
      }
      if (maxPrice !== undefined && maxPrice !== '') {
        filter.price.$lte = Number(maxPrice);
      }
    }

    // Sorting maps
    let sortObj = {};
    if (sort === 'price_asc') {
      sortObj = { price: 1 };
    } else if (sort === 'price_desc') {
      sortObj = { price: -1 };
    } else if (sort === 'rating') {
      sortObj = { rating: -1 };
    } else if (sort === 'newest') {
      sortObj = { createdAt: -1 };
    } else {
      // default: newest first
      sortObj = { createdAt: -1 };
    }

    // Pagination
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 12;
    const skip = (page - 1) * limit;

    // Execute queries
    const total = await Product.countDocuments(filter);
    const products = await Product.find(filter)
      .sort(sortObj)
      .skip(skip)
      .limit(limit);

    const totalPages = Math.ceil(total / limit);

    res.json({
      success: true,
      count: total,
      pages: totalPages,
      currentPage: page,
      products
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   GET /api/products/:id
 * @desc    Get single product by ID
 * @access  Public
 */
router.get('/:id', async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    const includeInactive = req.query.includeInactive === 'true';

    if (!product || (!product.isActive && !includeInactive)) {
      res.status(404);
      throw new Error('Product not found or has been removed');
    }

    res.json({
      success: true,
      product
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   POST /api/products
 * @desc    Create a new product
 * @access  Private/Admin
 */
router.post('/', protect, admin, async (req, res, next) => {
  try {
    const errors = validateProduct(req, false);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, errors });
    }

    const {
      name,
      price,
      originalPrice,
      images,
      description,
      category,
      subcategory,
      brand,
      stock,
      rating,
      reviewCount,
      orders,
      freeShipping,
      badge,
      features,
      specifications
    } = req.body;

    const product = new Product({
      name,
      price,
      originalPrice,
      images,
      description,
      category,
      subcategory,
      brand,
      stock: stock !== undefined ? stock : 0,
      rating: rating !== undefined ? rating : 0,
      reviewCount: reviewCount !== undefined ? reviewCount : 0,
      orders: orders !== undefined ? orders : 0,
      freeShipping: freeShipping || false,
      badge,
      features,
      specifications
    });

    const createdProduct = await product.save();
    res.status(201).json({
      success: true,
      product: createdProduct
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   PUT /api/products/:id
 * @desc    Update an existing product
 * @access  Private/Admin
 */
router.put('/:id', protect, admin, async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product || !product.isActive) {
      res.status(404);
      throw new Error('Product not found or has been removed');
    }

    const errors = validateProduct(req, true, product);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, errors });
    }

    // Run field validations on update
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      product: updatedProduct
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   DELETE /api/products/:id
 * @desc    Soft delete a product by setting isActive to false
 * @access  Private/Admin
 */
router.delete('/:id', protect, admin, async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product || !product.isActive) {
      res.status(404);
      throw new Error('Product not found or already removed');
    }

    // Soft delete: update isActive flag instead of hard deletion
    product.isActive = false;
    await product.save();

    res.json({
      success: true,
      message: 'Product soft deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

export default router;
