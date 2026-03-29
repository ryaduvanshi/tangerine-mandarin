// Sample activities data
export const SAMPLE_ACTIVITIES = [
  {
    "id": 1,
    "name": "Pike Place Market",
    "type": "Market/POI",
    "description": "Seattle's 100+ year old iconic destination. A public market with fishmongers, farmers, and local artisans.",
    "image_url": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
    "address": "85 Pike St",
    "time_range": "9 AM - 6 PM",
    "expense": "$",
    "effort": "Easy",
    "duration": "2-4 hours",
    "best_time": "Mornings",
    "source_urls": ["https://www.pikeplacemarket.org"],
    "metadata": {"iconic": true},
    "created_at": "2026-03-29T02:00:00Z"
  },
  {
    "id": 2,
    "name": "Paradise (Mt Rainier)",
    "type": "Nature/Hike",
    "description": "Legendary wildflower meadows and 360° mountain views on Mt Rainier.",
    "image_url": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    "address": "Mt Rainier NP",
    "time_range": "Seasonal",
    "expense": "$$",
    "effort": "Medium",
    "duration": "Full Day",
    "best_time": "Summer",
    "source_urls": ["https://www.nps.gov/mora"],
    "metadata": {"nps": true},
    "created_at": "2026-03-29T02:00:00Z"
  },
  {
    "id": 3,
    "name": "Rattlesnake Ledge",
    "type": "Nature/Hike",
    "description": "Popular 4.0 mile roundtrip hike with a sheer rock ledge offering stunning lake views.",
    "image_url": "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80",
    "address": "North Bend, WA",
    "time_range": "24/7",
    "expense": "Free",
    "effort": "Medium",
    "duration": "2-3 hours",
    "best_time": "Sunset",
    "source_urls": ["https://www.wta.org/go-hiking/hikes/rattlesnake-ledge"],
    "metadata": {"wta": true, "gain": "1160 ft"},
    "created_at": "2026-03-29T06:00:00Z"
  },
  {
    "id": 4,
    "name": "The Pink Door",
    "type": "Dining",
    "description": "Iconic Italian dining in Post Alley featuring cabaret and aerialist performances. Known for lasagna and city views.",
    "image_url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    "address": "1919 Post Alley",
    "time_range": "11:30 AM - 11 PM",
    "expense": "$$$",
    "effort": "Easy",
    "duration": "2 hours",
    "best_time": "Dinner",
    "source_urls": ["https://thepinkdoor.net"],
    "metadata": {"cabaret": true},
    "created_at": "2026-03-29T02:00:00Z"
  },
  {
    "id": 5,
    "name": "Space Needle",
    "type": "POI",
    "description": "Iconic Seattle landmark offering 360-degree views of the city, mountains, and Puget Sound.",
    "image_url": "https://images.unsplash.com/photo-1518235506717-e1ed3306a89b?w=800&q=80",
    "address": "400 Broad St",
    "time_range": "9 AM - 10 PM",
    "expense": "$$",
    "effort": "Easy",
    "duration": "1-2 hours",
    "best_time": "Sunset",
    "source_urls": ["https://www.spaceneedle.com"],
    "metadata": {"iconic": true},
    "created_at": "2026-03-29T02:00:00Z"
  },
  {
    "id": 6,
    "name": "Fremont Troll",
    "type": "POI",
    "description": "Giant concrete sculpture of a troll crushing a VW Beetle under the Aurora Bridge.",
    "image_url": "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=800&q=80",
    "address": "N 36th St, Seattle",
    "time_range": "24/7",
    "expense": "Free",
    "effort": "Easy",
    "duration": "30 mins",
    "best_time": "Anytime",
    "source_urls": ["https://www.fremontseattle.com"],
    "metadata": {"quirky": true},
    "created_at": "2026-03-29T02:00:00Z"
  },
  {
    "id": 7,
    "name": "Chihuly Garden and Glass",
    "type": "Museum",
    "description": "Stunning glass art museum showcasing Dale Chihuly's incredible installations.",
    "image_url": "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=800&q=80",
    "address": "305 Harrison St",
    "time_range": "10 AM - 8 PM",
    "expense": "$$$",
    "effort": "Easy",
    "duration": "2-3 hours",
    "best_time": "Afternoon",
    "source_urls": ["https://www.chihulygardenandglass.com"],
    "metadata": {"art": true},
    "created_at": "2026-03-29T02:00:00Z"
  },
  {
    "id": 8,
    "name": "Canlis",
    "type": "Dining",
    "description": "Fine dining institution with Pacific Northwest cuisine and breathtaking Lake Union views.",
    "image_url": "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    "address": "2576 Aurora Ave N",
    "time_range": "5 PM - 10 PM",
    "expense": "$$$$",
    "effort": "Easy",
    "duration": "3 hours",
    "best_time": "Dinner",
    "source_urls": ["https://canlis.com"],
    "metadata": {"fine_dining": true},
    "created_at": "2026-03-29T02:00:00Z"
  }
];

export type Activity = typeof SAMPLE_ACTIVITIES[0];

export const CITIES = [
  { id: 'seattle', name: 'Seattle' },
  { id: 'new-york', name: 'New York' },
  { id: 'san-francisco', name: 'San Francisco' },
  { id: 'amsterdam', name: 'Amsterdam' }
];

export const ACTIVITY_TYPES = ['All', 'Nature/Hike', 'Dining', 'POI', 'Market/POI', 'Museum'];
export const EXPENSE_LEVELS = ['All', 'Free', '$', '$$', '$$$', '$$$$'];
export const EFFORT_LEVELS = ['All', 'Easy', 'Medium', 'Hard'];
