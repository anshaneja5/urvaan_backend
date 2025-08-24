const Plant = require('../models/Plant');

const plantsData = [
  // Indoor Plants
  {
    name: "Monstera Deliciosa",
    price: 45.99,
    categories: ["Indoor", "Air Purifying", "Home Decor"],
    availability: true,
    description: "Large, glossy leaves with distinctive holes and splits. Perfect for adding tropical vibes to any room.",
    imageUrl: "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?w=400&h=400&fit=crop",
    stockQuantity: 15,
    careLevel: "Easy",
    lightRequirement: "Medium Light",
    wateringFrequency: "Medium"
  },
  {
    name: "Snake Plant (Sansevieria)",
    price: 29.99,
    categories: ["Indoor", "Air Purifying", "Low Maintenance"],
    availability: true,
    description: "Tall, upright leaves that are virtually indestructible. Great for beginners and low-light areas.",
    imageUrl: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=400&h=400&fit=crop",
    stockQuantity: 25,
    careLevel: "Easy",
    lightRequirement: "Low Light",
    wateringFrequency: "Low"
  },
  {
    name: "ZZ Plant",
    price: 34.99,
    categories: ["Indoor", "Low Maintenance", "Home Decor"],
    availability: true,
    description: "Glossy, dark green leaves that thrive in low light and require minimal care.",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
    stockQuantity: 20,
    careLevel: "Easy",
    lightRequirement: "Low Light",
    wateringFrequency: "Low"
  },
  {
    name: "Pothos (Devil's Ivy)",
    price: 24.99,
    categories: ["Indoor", "Air Purifying", "Low Maintenance"],
    availability: true,
    description: "Trailing vine with heart-shaped leaves. Perfect for hanging baskets or climbing up moss poles.",
    imageUrl: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=400&h=400&fit=crop",
    stockQuantity: 30,
    careLevel: "Easy",
    lightRequirement: "Low Light",
    wateringFrequency: "Medium"
  },
  {
    name: "Peace Lily",
    price: 39.99,
    categories: ["Indoor", "Air Purifying", "Flowering"],
    availability: true,
    description: "Beautiful white flowers and glossy leaves. Excellent air purifier that blooms throughout the year.",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
    stockQuantity: 18,
    careLevel: "Medium",
    lightRequirement: "Medium Light",
    wateringFrequency: "High"
  },
  
  // Succulents
  {
    name: "Echeveria Elegans",
    price: 12.99,
    categories: ["Succulent", "Indoor", "Low Maintenance"],
    availability: true,
    description: "Rosette-forming succulent with powdery blue-green leaves. Perfect for windowsills and terrariums.",
    imageUrl: "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?w=400&h=400&fit=crop",
    stockQuantity: 40,
    careLevel: "Easy",
    lightRequirement: "Bright Light",
    wateringFrequency: "Low"
  },
  {
    name: "Jade Plant",
    price: 19.99,
    categories: ["Succulent", "Indoor", "Low Maintenance"],
    availability: true,
    description: "Tree-like succulent with thick, glossy leaves. Symbol of good luck and prosperity.",
    imageUrl: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=400&h=400&fit=crop",
    stockQuantity: 22,
    careLevel: "Easy",
    lightRequirement: "Bright Light",
    wateringFrequency: "Low"
  },
  {
    name: "Aloe Vera",
    price: 16.99,
    categories: ["Succulent", "Indoor", "Herb"],
    availability: true,
    description: "Medicinal succulent with gel-filled leaves. Great for treating minor burns and skin irritations.",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
    stockQuantity: 35,
    careLevel: "Easy",
    lightRequirement: "Bright Light",
    wateringFrequency: "Low"
  },
  
  // Outdoor Plants
  {
    name: "Lavender",
    price: 18.99,
    categories: ["Outdoor", "Herb", "Flowering"],
    availability: true,
    description: "Fragrant purple flowers that attract pollinators. Perfect for gardens and outdoor spaces.",
    imageUrl: "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?w=400&h=400&fit=crop",
    stockQuantity: 28,
    careLevel: "Medium",
    lightRequirement: "Direct Sunlight",
    wateringFrequency: "Low"
  },
  {
    name: "Rosemary",
    price: 14.99,
    categories: ["Outdoor", "Herb", "Low Maintenance"],
    availability: true,
    description: "Aromatic evergreen herb with needle-like leaves. Great for cooking and garden borders.",
    imageUrl: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=400&h=400&fit=crop",
    stockQuantity: 32,
    careLevel: "Easy",
    lightRequirement: "Direct Sunlight",
    wateringFrequency: "Low"
  },
  {
    name: "Mint",
    price: 11.99,
    categories: ["Outdoor", "Herb", "Low Maintenance"],
    availability: true,
    description: "Fast-growing herb with refreshing leaves. Perfect for teas, cocktails, and garden ground cover.",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
    stockQuantity: 45,
    careLevel: "Easy",
    lightRequirement: "Medium Light",
    wateringFrequency: "High"
  },
  
  // Air Purifying Plants
  {
    name: "Spider Plant",
    price: 21.99,
    categories: ["Indoor", "Air Purifying", "Low Maintenance"],
    availability: true,
    description: "Produces plantlets on long stems. Excellent air purifier and easy to propagate.",
    imageUrl: "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?w=400&h=400&fit=crop",
    stockQuantity: 26,
    careLevel: "Easy",
    lightRequirement: "Medium Light",
    wateringFrequency: "Medium"
  },
  {
    name: "Boston Fern",
    price: 31.99,
    categories: ["Indoor", "Air Purifying", "Foliage"],
    availability: true,
    description: "Lush, feathery fronds that add texture and humidity to any room.",
    imageUrl: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=400&h=400&fit=crop",
    stockQuantity: 19,
    careLevel: "Medium",
    lightRequirement: "Medium Light",
    wateringFrequency: "High"
  },
  
  // Flowering Plants
  {
    name: "Orchid (Phalaenopsis)",
    price: 49.99,
    categories: ["Indoor", "Flowering", "Home Decor"],
    availability: true,
    description: "Elegant flowers that last for months. Perfect for adding sophistication to any space.",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
    stockQuantity: 12,
    careLevel: "Hard",
    lightRequirement: "Medium Light",
    wateringFrequency: "Medium"
  },
  {
    name: "African Violet",
    price: 15.99,
    categories: ["Indoor", "Flowering", "Low Maintenance"],
    availability: true,
    description: "Compact plant with velvety leaves and colorful flowers. Blooms year-round with proper care.",
    imageUrl: "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?w=400&h=400&fit=crop",
    stockQuantity: 38,
    careLevel: "Medium",
    lightRequirement: "Medium Light",
    wateringFrequency: "Medium"
  },
  
  // Cactus
  {
    name: "Golden Barrel Cactus",
    price: 22.99,
    categories: ["Cactus", "Indoor", "Low Maintenance"],
    availability: true,
    description: "Spherical cactus with golden spines. Perfect for desert-themed decor.",
    imageUrl: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=400&h=400&fit=crop",
    stockQuantity: 24,
    careLevel: "Easy",
    lightRequirement: "Direct Sunlight",
    wateringFrequency: "Low"
  },
  {
    name: "Christmas Cactus",
    price: 27.99,
    categories: ["Cactus", "Indoor", "Flowering"],
    availability: true,
    description: "Blooms with colorful flowers during the holiday season. Easy to care for and propagate.",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
    stockQuantity: 16,
    careLevel: "Easy",
    lightRequirement: "Medium Light",
    wateringFrequency: "Medium"
  },
  
  // More Indoor Plants
  {
    name: "Fiddle Leaf Fig",
    price: 89.99,
    categories: ["Indoor", "Home Decor", "Foliage"],
    availability: true,
    description: "Large, violin-shaped leaves that make a bold statement in any room.",
    imageUrl: "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?w=400&h=400&fit=crop",
    stockQuantity: 8,
    careLevel: "Hard",
    lightRequirement: "Bright Light",
    wateringFrequency: "Medium"
  },
  {
    name: "Chinese Evergreen",
    price: 36.99,
    categories: ["Indoor", "Low Maintenance", "Foliage"],
    availability: true,
    description: "Colorful leaves with unique patterns. Thrives in low light conditions.",
    imageUrl: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=400&h=400&fit=crop",
    stockQuantity: 21,
    careLevel: "Easy",
    lightRequirement: "Low Light",
    wateringFrequency: "Medium"
  },
  {
    name: "Calathea Orbifolia",
    price: 42.99,
    categories: ["Indoor", "Foliage", "Home Decor"],
    availability: true,
    description: "Large, round leaves with silver stripes. Adds tropical elegance to any space.",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
    stockQuantity: 14,
    careLevel: "Hard",
    lightRequirement: "Medium Light",
    wateringFrequency: "High"
  },
  
  // More Succulents
  {
    name: "String of Pearls",
    price: 18.99,
    categories: ["Succulent", "Indoor", "Home Decor"],
    availability: true,
    description: "Trailing succulent with bead-like leaves. Perfect for hanging planters.",
    imageUrl: "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?w=400&h=400&fit=crop",
    stockQuantity: 29,
    careLevel: "Medium",
    lightRequirement: "Bright Light",
    wateringFrequency: "Low"
  },
  {
    name: "Haworthia",
    price: 13.99,
    categories: ["Succulent", "Indoor", "Low Maintenance"],
    availability: true,
    description: "Small, rosette-forming succulent with translucent leaves. Great for small spaces.",
    imageUrl: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=400&h=400&fit=crop",
    stockQuantity: 33,
    careLevel: "Easy",
    lightRequirement: "Bright Light",
    wateringFrequency: "Low"
  },
  
  // More Herbs
  {
    name: "Basil",
    price: 9.99,
    categories: ["Outdoor", "Herb", "Low Maintenance"],
    availability: true,
    description: "Aromatic herb essential for Italian cuisine. Easy to grow and harvest.",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
    stockQuantity: 50,
    careLevel: "Easy",
    lightRequirement: "Direct Sunlight",
    wateringFrequency: "Medium"
  },
  {
    name: "Thyme",
    price: 12.99,
    categories: ["Outdoor", "Herb", "Low Maintenance"],
    availability: true,
    description: "Woody herb with small, aromatic leaves. Perfect for ground cover and culinary use.",
    imageUrl: "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?w=400&h=400&fit=crop",
    stockQuantity: 27,
    careLevel: "Easy",
    lightRequirement: "Direct Sunlight",
    wateringFrequency: "Low"
  },
  
  // More Air Purifying Plants
  {
    name: "Bamboo Palm",
    price: 54.99,
    categories: ["Indoor", "Air Purifying", "Foliage"],
    availability: true,
    description: "Tall, graceful palm that adds height and tropical feel to any room.",
    imageUrl: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=400&h=400&fit=crop",
    stockQuantity: 11,
    careLevel: "Medium",
    lightRequirement: "Medium Light",
    wateringFrequency: "Medium"
  },
  {
    name: "English Ivy",
    price: 19.99,
    categories: ["Indoor", "Air Purifying", "Low Maintenance"],
    availability: true,
    description: "Trailing vine that can climb or hang. Excellent air purifier and easy to care for.",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
    stockQuantity: 31,
    careLevel: "Easy",
    lightRequirement: "Low Light",
    wateringFrequency: "Medium"
  },
  
  // More Flowering Plants
  {
    name: "Anthurium",
    price: 44.99,
    categories: ["Indoor", "Flowering", "Home Decor"],
    availability: true,
    description: "Tropical plant with glossy leaves and bright, heart-shaped flowers.",
    imageUrl: "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?w=400&h=400&fit=crop",
    stockQuantity: 17,
    careLevel: "Medium",
    lightRequirement: "Medium Light",
    wateringFrequency: "Medium"
  },
  {
    name: "Kalanchoe",
    price: 16.99,
    categories: ["Indoor", "Flowering", "Succulent"],
    availability: true,
    description: "Compact succulent that produces clusters of colorful flowers. Blooms for weeks.",
    imageUrl: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=400&h=400&fit=crop",
    stockQuantity: 36,
    careLevel: "Easy",
    lightRequirement: "Bright Light",
    wateringFrequency: "Low"
  },
  
  // More Cactus Varieties
  {
    name: "Bunny Ears Cactus",
    price: 20.99,
    categories: ["Cactus", "Indoor", "Low Maintenance"],
    availability: true,
    description: "Flat, oval pads that resemble bunny ears. Easy to care for and grows quickly.",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
    stockQuantity: 23,
    careLevel: "Easy",
    lightRequirement: "Direct Sunlight",
    wateringFrequency: "Low"
  },
  {
    name: "Old Lady Cactus",
    price: 25.99,
    categories: ["Cactus", "Indoor", "Flowering"],
    availability: true,
    description: "Spherical cactus covered in white hair-like spines. Produces pink flowers in spring.",
    imageUrl: "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?w=400&h=400&fit=crop",
    stockQuantity: 19,
    careLevel: "Easy",
    lightRequirement: "Direct Sunlight",
    wateringFrequency: "Low"
  },
  
  // More Foliage Plants
  {
    name: "Dieffenbachia",
    price: 38.99,
    categories: ["Indoor", "Foliage", "Home Decor"],
    availability: true,
    description: "Large, variegated leaves with striking patterns. Adds drama to any room.",
    imageUrl: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=400&h=400&fit=crop",
    stockQuantity: 15,
    careLevel: "Medium",
    lightRequirement: "Medium Light",
    wateringFrequency: "Medium"
  },
  {
    name: "Philodendron Brasil",
    price: 32.99,
    categories: ["Indoor", "Foliage", "Low Maintenance"],
    availability: true,
    description: "Trailing plant with heart-shaped leaves featuring yellow variegation.",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
    stockQuantity: 24,
    careLevel: "Easy",
    lightRequirement: "Medium Light",
    wateringFrequency: "Medium"
  },
  
  // More Low Maintenance Plants
  {
    name: "Cast Iron Plant",
    price: 41.99,
    categories: ["Indoor", "Low Maintenance", "Foliage"],
    availability: true,
    description: "Nearly indestructible plant with dark green, leathery leaves. Perfect for beginners.",
    imageUrl: "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?w=400&h=400&fit=crop",
    stockQuantity: 13,
    careLevel: "Easy",
    lightRequirement: "Low Light",
    wateringFrequency: "Low"
  },
  {
    name: "Ponytail Palm",
    price: 47.99,
    categories: ["Indoor", "Low Maintenance", "Foliage"],
    availability: true,
    description: "Unique plant with a swollen trunk and long, curly leaves. Very drought-tolerant.",
    imageUrl: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=400&h=400&fit=crop",
    stockQuantity: 10,
    careLevel: "Easy",
    lightRequirement: "Bright Light",
    wateringFrequency: "Low"
  },
  
  // More Home Decor Plants
  {
    name: "Bird of Paradise",
    price: 79.99,
    categories: ["Indoor", "Home Decor", "Foliage"],
    availability: true,
    description: "Large, banana-like leaves that create a tropical paradise feel. Can grow very tall.",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
    stockQuantity: 7,
    careLevel: "Medium",
    lightRequirement: "Bright Light",
    wateringFrequency: "Medium"
  },
  {
    name: "Rubber Plant",
    price: 56.99,
    categories: ["Indoor", "Home Decor", "Foliage"],
    availability: true,
    description: "Large, glossy leaves that add sophistication to any space. Easy to care for.",
    imageUrl: "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?w=400&h=400&fit=crop",
    stockQuantity: 12,
    careLevel: "Easy",
    lightRequirement: "Medium Light",
    wateringFrequency: "Medium"
  },
  
  // More Outdoor Varieties
  {
    name: "Lantana",
    price: 17.99,
    categories: ["Outdoor", "Flowering", "Low Maintenance"],
    availability: true,
    description: "Colorful flowers that attract butterflies and hummingbirds. Drought-tolerant and easy to grow.",
    imageUrl: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=400&h=400&fit=crop",
    stockQuantity: 34,
    careLevel: "Easy",
    lightRequirement: "Direct Sunlight",
    wateringFrequency: "Low"
  },
  {
    name: "Salvia",
    price: 15.99,
    categories: ["Outdoor", "Flowering", "Low Maintenance"],
    availability: true,
    description: "Spike-like flowers in various colors. Attracts pollinators and is drought-resistant.",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
    stockQuantity: 29,
    careLevel: "Easy",
    lightRequirement: "Direct Sunlight",
    wateringFrequency: "Low"
  },
  
  // More Specialized Plants
  {
    name: "Venus Fly Trap",
    price: 23.99,
    categories: ["Indoor", "Low Maintenance", "Home Decor"],
    availability: true,
    description: "Fascinating carnivorous plant that catches insects. Great conversation starter.",
    imageUrl: "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?w=400&h=400&fit=crop",
    stockQuantity: 18,
    careLevel: "Hard",
    lightRequirement: "Bright Light",
    wateringFrequency: "High"
  },
  {
    name: "Lucky Bamboo",
    price: 19.99,
    categories: ["Indoor", "Home Decor", "Low Maintenance"],
    availability: true,
    description: "Symbol of good fortune and prosperity. Can be grown in water or soil.",
    imageUrl: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=400&h=400&fit=crop",
    stockQuantity: 42,
    careLevel: "Easy",
    lightRequirement: "Low Light",
    wateringFrequency: "High"
  },
  
  // More Succulent Varieties
  {
    name: "Sedum Morganianum",
    price: 21.99,
    categories: ["Succulent", "Indoor", "Home Decor"],
    availability: true,
    description: "Trailing succulent with plump, teardrop-shaped leaves. Perfect for hanging baskets.",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
    stockQuantity: 26,
    careLevel: "Easy",
    lightRequirement: "Bright Light",
    wateringFrequency: "Low"
  },
  {
    name: "Aeonium",
    price: 24.99,
    categories: ["Succulent", "Indoor", "Foliage"],
    availability: true,
    description: "Rosette-forming succulent with colorful leaves. Some varieties change color with seasons.",
    imageUrl: "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?w=400&h=400&fit=crop",
    stockQuantity: 20,
    careLevel: "Medium",
    lightRequirement: "Bright Light",
    wateringFrequency: "Low"
  },
  
  // More Herb Varieties
  {
    name: "Sage",
    price: 13.99,
    categories: ["Outdoor", "Herb", "Low Maintenance"],
    availability: true,
    description: "Aromatic herb with gray-green leaves. Essential for stuffing and savory dishes.",
    imageUrl: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=400&h=400&fit=crop",
    stockQuantity: 31,
    careLevel: "Easy",
    lightRequirement: "Direct Sunlight",
    wateringFrequency: "Low"
  },
  {
    name: "Oregano",
    price: 11.99,
    categories: ["Outdoor", "Herb", "Low Maintenance"],
    availability: true,
    description: "Mediterranean herb essential for Italian and Greek cuisine. Easy to grow and harvest.",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
    stockQuantity: 37,
    careLevel: "Easy",
    lightRequirement: "Direct Sunlight",
    wateringFrequency: "Low"
  },
  
  // More Air Purifying Varieties
  {
    name: "Dracaena Marginata",
    price: 43.99,
    categories: ["Indoor", "Air Purifying", "Foliage"],
    availability: true,
    description: "Tall plant with thin, arching leaves. Excellent air purifier and architectural interest.",
    imageUrl: "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?w=400&h=400&fit=crop",
    stockQuantity: 16,
    careLevel: "Easy",
    lightRequirement: "Medium Light",
    wateringFrequency: "Low"
  },
  {
    name: "Bamboo",
    price: 28.99,
    categories: ["Indoor", "Air Purifying", "Home Decor"],
    availability: true,
    description: "Fast-growing grass that adds height and tropical feel. Can be grown in water or soil.",
    imageUrl: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=400&h=400&fit=crop",
    stockQuantity: 25,
    careLevel: "Easy",
    lightRequirement: "Medium Light",
    wateringFrequency: "High"
  },
  
  // More Flowering Varieties
  {
    name: "Cyclamen",
    price: 26.99,
    categories: ["Indoor", "Flowering", "Home Decor"],
    availability: true,
    description: "Compact plant with heart-shaped leaves and colorful flowers. Blooms in winter.",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
    stockQuantity: 22,
    careLevel: "Medium",
    lightRequirement: "Medium Light",
    wateringFrequency: "Medium"
  },
  {
    name: "Begonia",
    price: 18.99,
    categories: ["Indoor", "Flowering", "Foliage"],
    availability: true,
    description: "Beautiful flowers and interesting leaves. Many varieties available for different light conditions.",
    imageUrl: "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?w=400&h=400&fit=crop",
    stockQuantity: 35,
    careLevel: "Medium",
    lightRequirement: "Medium Light",
    wateringFrequency: "Medium"
  },
  
  // More Cactus Varieties
  {
    name: "Prickly Pear Cactus",
    price: 29.99,
    categories: ["Cactus", "Outdoor", "Low Maintenance"],
    availability: true,
    description: "Flat, paddle-shaped segments that can grow quite large. Produces edible fruits.",
    imageUrl: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=400&h=400&fit=crop",
    stockQuantity: 14,
    careLevel: "Easy",
    lightRequirement: "Direct Sunlight",
    wateringFrequency: "Low"
  },
  {
    name: "Saguaro Cactus",
    price: 89.99,
    categories: ["Cactus", "Outdoor", "Low Maintenance"],
    availability: true,
    description: "Iconic cactus that can grow very tall. Perfect for desert landscapes and large spaces.",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
    stockQuantity: 5,
    careLevel: "Easy",
    lightRequirement: "Direct Sunlight",
    wateringFrequency: "Low"
  },
  
  // More Foliage Varieties
  {
    name: "Croton",
    price: 33.99,
    categories: ["Indoor", "Foliage", "Home Decor"],
    availability: true,
    description: "Colorful leaves with vibrant patterns. Adds tropical color to any room.",
    imageUrl: "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?w=400&h=400&fit=crop",
    stockQuantity: 19,
    careLevel: "Medium",
    lightRequirement: "Bright Light",
    wateringFrequency: "Medium"
  },
  {
    name: "Aglaonema",
    price: 37.99,
    categories: ["Indoor", "Foliage", "Low Maintenance"],
    availability: true,
    description: "Chinese evergreen with colorful, patterned leaves. Thrives in low light conditions.",
    imageUrl: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=400&h=400&fit=crop",
    stockQuantity: 18,
    careLevel: "Easy",
    lightRequirement: "Low Light",
    wateringFrequency: "Medium"
  }
];

const seedPlants = async () => {
  try {
    // Clear existing plants
    await Plant.deleteMany({});
    
    // Insert new plants
    const result = await Plant.insertMany(plantsData);
    
    console.log(`Successfully seeded ${result.length} plants`);
    process.exit(0);
  } catch (error) {
    console.error('Error seeding plants:', error);
    process.exit(1);
  }
};

// Run seeder if this file is executed directly
if (require.main === module) {
  seedPlants();
}

module.exports = { seedPlants, plantsData }; 