const express = require('express');
const router = express.Router();
const Plant = require('../models/Plant');
const { body, validationResult } = require('express-validator');

// Get all plants with search and filter
router.get('/', async (req, res) => {
  try {
    const { search, category, availability, sortBy = 'name', sortOrder = 'asc' } = req.query;
    
    let query = {};
    
    // Search functionality
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { categories: { $regex: search, $options: 'i' } }
      ];
    }
    
    // Category filter
    if (category) {
      query.categories = { $in: [category] };
    }
    
    // Availability filter
    if (availability !== undefined) {
      query.availability = availability === 'true';
    }
    
    // Sorting
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;
    
    const plants = await Plant.find(query).sort(sortOptions);
    
    res.json({
      success: true,
      count: plants.length,
      data: plants
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching plants',
      error: error.message
    });
  }
});

// Get plant by ID
router.get('/:id', async (req, res) => {
  try {
    const plant = await Plant.findById(req.params.id);
    if (!plant) {
      return res.status(404).json({
        success: false,
        message: 'Plant not found'
      });
    }
    res.json({
      success: true,
      data: plant
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching plant',
      error: error.message
    });
  }
});

// Add new plant (Admin feature)
router.post('/', [
  body('name').trim().isLength({ min: 1 }).withMessage('Plant name is required'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('categories').isArray({ min: 1 }).withMessage('At least one category is required'),
  body('categories.*').isIn(['Indoor', 'Outdoor', 'Succulent', 'Air Purifying', 'Home Decor', 'Low Maintenance', 'Flowering', 'Foliage', 'Herb', 'Cactus']).withMessage('Invalid category'),
  body('availability').isBoolean().withMessage('Availability must be a boolean'),
  body('stockQuantity').optional().isInt({ min: 0 }).withMessage('Stock quantity must be a non-negative integer')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation errors',
        errors: errors.array()
      });
    }
    
    const plant = new Plant(req.body);
    const savedPlant = await plant.save();
    
    res.status(201).json({
      success: true,
      message: 'Plant added successfully',
      data: savedPlant
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error adding plant',
      error: error.message
    });
  }
});

// Update plant
router.put('/:id', async (req, res) => {
  try {
    const plant = await Plant.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!plant) {
      return res.status(404).json({
        success: false,
        message: 'Plant not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Plant updated successfully',
      data: plant
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating plant',
      error: error.message
    });
  }
});

// Delete plant
router.delete('/:id', async (req, res) => {
  try {
    const plant = await Plant.findByIdAndDelete(req.params.id);
    
    if (!plant) {
      return res.status(404).json({
        success: false,
        message: 'Plant not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Plant deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting plant',
      error: error.message
    });
  }
});

module.exports = router; 