const express = require('express');
const router = express.Router();

// Get all available categories
router.get('/', (req, res) => {
  const categories = [
    'Indoor',
    'Outdoor', 
    'Succulent',
    'Air Purifying',
    'Home Decor',
    'Low Maintenance',
    'Flowering',
    'Foliage',
    'Herb',
    'Cactus'
  ];
  
  res.json({
    success: true,
    data: categories
  });
});

module.exports = router; 