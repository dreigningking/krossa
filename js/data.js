window.KROSSA = {
  cities: [
    { id: "lagos", name: "Lagos", country: "Nigeria", market: "ng" },
    { id: "ibadan", name: "Ibadan", country: "Nigeria", market: "ng" },
    { id: "abuja", name: "Abuja", country: "Nigeria", market: "ng" },
    { id: "cotonou", name: "Cotonou", country: "Benin", market: "bj" },
    { id: "ouidah", name: "Ouidah", country: "Benin", market: "bj" },
    { id: "lome", name: "Lomé", country: "Togo", market: "tg" },
    { id: "kpalime", name: "Kpalimé", country: "Togo", market: "tg" },
    { id: "accra", name: "Accra", country: "Ghana", market: "gh" },
    { id: "capecoast", name: "Cape Coast", country: "Ghana", market: "gh" },
    { id: "abidjan", name: "Abidjan", country: "Côte d’Ivoire", market: "ci" },
    { id: "bassam", name: "Grand-Bassam", country: "Côte d’Ivoire", market: "ci" },
    { id: "ikeja", name: "Ikeja", country: "Nigeria", market: "ng" },
    { id: "badagry", name: "Badagry", country: "Nigeria", market: "ng" },
    { id: "abomey", name: "Abomey", country: "Benin", market: "bj" },
    { id: "togoville", name: "Togoville", country: "Togo", market: "tg" },
    { id: "elmina", name: "Elmina", country: "Ghana", market: "gh" },
    { id: "assinie", name: "Assinie", country: "Côte d’Ivoire", market: "ci" }
  ],
  markets: [
    { id: "ng", name: "Nigeria", currency: "₦", flag: "NG" },
    { id: "bj", name: "Benin", currency: "CFA", flag: "BJ" },
    { id: "tg", name: "Togo", currency: "CFA", flag: "TG" },
    { id: "gh", name: "Ghana", currency: "GH₵", flag: "GH" },
    { id: "ci", name: "Côte d’Ivoire", currency: "CFA", flag: "CI" }
  ],
  places: [
    { country: "Nigeria", kind: "Nature", name: "Lekki Conservation Centre", town: "Lagos", city: "lagos", note: "Forest trails and a canopy walkway. Open Tue–Sun.", image: "img/places/lekki.jpg" },
    { country: "Nigeria", kind: "Culture", name: "Nike Art Gallery", town: "Lagos", city: "lagos", note: "Four floors of Nigerian art in Lekki.", image: "img/places/nike.jpg" },
    { country: "Nigeria", kind: "Culture", name: "New Afrika Shrine", town: "Ikeja", city: "ikeja", note: "Live music venue. Evening shows.", image: "img/places/shrine.jpg" },
    { country: "Nigeria", kind: "History", name: "National Museum", town: "Lagos", city: "lagos", note: "Onikan museum of Nigerian heritage.", image: "img/places/museum-lagos.jpg" },
    { country: "Nigeria", kind: "History", name: "Badagry slave route", town: "Badagry", city: "badagry", note: "Heritage route and museums.", image: "img/places/badagry.jpg" },
    { country: "Nigeria", kind: "Beach", name: "Tarkwa Bay", town: "Lagos", city: "lagos", note: "Sheltered beach reached by boat.", image: "img/places/tarkwa.jpg" },
    { country: "Benin", kind: "History", name: "Door of No Return", town: "Ouidah", city: "ouidah", note: "Memorial on the Atlantic coast.", image: "img/places/ouidah-door.jpg" },
    { country: "Benin", kind: "Culture", name: "Python Temple", town: "Ouidah", city: "ouidah", note: "Sacred python temple in Ouidah.", image: "img/places/python-temple.jpg" },
    { country: "Benin", kind: "Nature", name: "Ganvié stilt village", town: "Cotonou", city: "cotonou", note: "Lake village reached by pirogue from Cotonou.", image: "img/places/ganvie.jpg" },
    { country: "Benin", kind: "Market", name: "Dantokpa Market", town: "Cotonou", city: "cotonou", note: "West Africa’s large open-air market.", image: "img/places/dantokpa.jpg" },
    { country: "Benin", kind: "History", name: "Royal Palaces of Abomey", town: "Abomey", city: "abomey", note: "UNESCO royal palaces.", image: "img/places/abomey.jpg" },
    { country: "Togo", kind: "Market", name: "Grand Marché", town: "Lomé", city: "lome", note: "Lomé’s busy central market.", image: "img/places/grand-marche.jpg" },
    { country: "Togo", kind: "Culture", name: "Akodessawa market", town: "Lomé", city: "lome", note: "Traditional market in Lomé.", image: "img/places/akodessawa.jpg" },
    { country: "Togo", kind: "History", name: "Togoville", town: "Togoville", city: "togoville", note: "Lakeside town reached from Lomé.", image: "img/places/togoville.jpg" },
    { country: "Togo", kind: "Beach", name: "Lomé beach", town: "Lomé", city: "lome", note: "Atlantic beach along the boulevard.", image: "img/places/lome-beach.jpg" },
    { country: "Togo", kind: "Nature", name: "Kpalimé waterfalls", town: "Kpalimé", city: "kpalime", note: "Hill town and falls north of Lomé.", image: "img/places/kpalime.jpg" },
    { country: "Ghana", kind: "History", name: "Cape Coast Castle", town: "Cape Coast", city: "capecoast", note: "Historic fort and museum on the coast.", image: "img/places/cape-coast.jpg" },
    { country: "Ghana", kind: "History", name: "Elmina Castle", town: "Elmina", city: "elmina", note: "Coastal castle west of Cape Coast.", image: "img/places/elmina.jpg" },
    { country: "Ghana", kind: "Nature", name: "Kakum canopy walk", town: "Cape Coast", city: "capecoast", note: "Rainforest walkway inland from Cape Coast.", image: "img/places/kakum.jpg" },
    { country: "Ghana", kind: "History", name: "Kwame Nkrumah Memorial Park", town: "Accra", city: "accra", note: "Memorial park in central Accra.", image: "img/places/nkrumah.jpg" },
    { country: "Ghana", kind: "Beach", name: "Labadi Beach", town: "Accra", city: "accra", note: "Popular Accra beach.", image: "img/places/labadi.jpg" },
    { country: "Côte d’Ivoire", kind: "History", name: "Grand-Bassam old town", town: "Grand-Bassam", city: "bassam", note: "Heritage seaside town.", image: "img/places/bassam.jpg" },
    { country: "Côte d’Ivoire", kind: "Nature", name: "Banco National Park", town: "Abidjan", city: "abidjan", note: "Forest park in Abidjan.", image: "img/places/banco.jpg" },
    { country: "Côte d’Ivoire", kind: "Culture", name: "St Paul’s Cathedral", town: "Abidjan", city: "abidjan", note: "Landmark cathedral in Abidjan.", image: "img/places/st-paul.jpg" },
    { country: "Côte d’Ivoire", kind: "Culture", name: "Museum of Civilisations", town: "Abidjan", city: "abidjan", note: "National museum in Abidjan.", image: "img/places/museum-abidjan.jpg" },
    { country: "Côte d’Ivoire", kind: "Beach", name: "Assinie beaches", town: "Assinie", city: "assinie", note: "Lagoon and ocean beaches east of Abidjan.", image: "img/places/assinie.jpg" }
  ],
  pickup: {
    Nigeria: {
      "Trade Fair Complex": ["ASPAMDA", "BBA Balogun", "Machine parts", "Tyre village", "Kitchen and tools"],
      "Alaba International": ["Electronics", "Lighting", "Building materials"],
      "Idumota, Eko": ["Films and music", "Wholesale goods", "Pharmaceuticals"],
      "Odunade": ["Plumbing materials"],
      "Ladipo": ["Toyota parts", "Honda parts", "Used engines"],
      "Balogun Island": ["Fabrics", "Shoes and bags"],
      "Mile 12": ["Foodstuff"]
    },
    Benin: { "Dantokpa Market": ["Main gate", "Textile row", "Food hall"] },
    Togo: { "Grand Marché, Lomé": ["Main hall", "Fabric lane"] },
    Ghana: { "Makola Market": ["Main", "Kantamanto"] },
    "Côte d’Ivoire": { "Treichville Market": ["Main", "Adjamé"] }
  },
  categories: {
    "Food & farming": ["Cassava chips", "Soybeans", "Cashew nuts", "Rice", "Palm oil", "Sesame seeds"],
    "Vehicles & parts": ["Tyres", "Motor spare parts", "Car batteries", "Motorcycles", "Engine oil"],
    "Phones & tablets": ["Smartphones", "Chargers", "Earphones", "Power banks", "Tablets"],
    Electronics: ["Televisions", "Speakers", "LED bulbs", "Fans", "Generators"],
    "Home & furniture": ["Plastic chairs", "Mattresses", "Cooking pots", "Buckets", "Sofas"],
    Fashion: ["Fabrics", "Shoes", "Bags", "T-shirts", "Watches"],
    "Beauty & care": ["Body lotion", "Soap", "Hair extensions", "Perfume", "Toothpaste"],
    "Building & repair": ["Cement", "Iron rods", "Paint", "Pipes", "Hand tools"],
    "Commercial equipment": ["Sewing machines", "Freezers", "Weighing scales", "Farm machines", "Shop trolleys"],
    "Babies & kids": ["Feeding bottles", "Toys", "Diapers", "School bags", "Kids bicycles"],
    "Animals & feed": ["Poultry", "Animal feed", "Fish", "Eggs", "Goats"],
    "Drinks & groceries": ["Soft drinks", "Juice", "Spaghetti", "Tomato paste", "Salt"],
    "Office & school": ["Exercise books", "Pens", "Printing paper", "Printers", "Calculators"],
    Services: ["Packaging", "Warehousing", "Repairs", "Printing", "Cleaning"]
  },
  packages: [
    { id: "envelope", name: "Envelope", icon: "✉️", image: "img/packages/envelope.jpg", max: "0.5 kg · 32 × 24 cm", price: { ng: 2500, bj: 1800, tg: 1800, gh: 35, ci: 1800 } },
    { id: "small", name: "Small carton", icon: "📦", image: "img/packages/small.jpg", max: "5 kg · 30 × 20 × 20 cm", price: { ng: 6500, bj: 4500, tg: 4500, gh: 80, ci: 4500 } },
    { id: "medium", name: "Medium carton", icon: "🗃️", image: "img/packages/medium.jpg", max: "15 kg · 45 × 35 × 30 cm", price: { ng: 12000, bj: 8500, tg: 8500, gh: 140, ci: 8500 } },
    { id: "large", name: "Large carton", icon: "📫", image: "img/packages/large.jpg", max: "30 kg · 60 × 45 × 40 cm", price: { ng: 22000, bj: 15000, tg: 15000, gh: 240, ci: 15000 } },
    { id: "sack", name: "Sack", icon: "🌾", image: "img/packages/sack.jpg", max: "50 kg · standard sack", price: { ng: 18000, bj: 12000, tg: 12000, gh: 200, ci: 12000 } },
    { id: "truck", name: "Full truck", icon: "🚚", image: "img/packages/truck.jpg", max: "Up to 10 tonnes", price: { ng: 250000, bj: 180000, tg: 180000, gh: 2800, ci: 180000 } }
  ],
  operators: [
    { id: "op1", name: "Coastline Coaches", city: "Lagos", rating: 4.8, verified: true },
    { id: "op2", name: "Sahel Link", city: "Cotonou", rating: 4.6, verified: true },
    { id: "op3", name: "Volta Express", city: "Accra", rating: 4.7, verified: true },
    { id: "op4", name: "Lagune Motors", city: "Abidjan", rating: 4.5, verified: false }
  ],
  trips: [
    { id: "t1", from: "lagos", to: "lome", date: "2026-12-27", time: "06:30", operator: "op1", vehicle: "Coach", seats: 12, price: 28000, currency: "₦", pickup: "Jibowu Park, Lagos" },
    { id: "t2", from: "lagos", to: "lome", date: "2026-12-28", time: "07:00", operator: "op1", vehicle: "Coach", seats: 4, price: 28000, currency: "₦", pickup: "Jibowu Park, Lagos" },
    { id: "t3", from: "lagos", to: "lome", date: "2026-12-29", time: "21:00", operator: "op2", vehicle: "Minibus", seats: 0, price: 25000, currency: "CFA", pickup: "Mile 2, Lagos" },
    { id: "t4", from: "lagos", to: "accra", date: "2026-12-28", time: "05:45", operator: "op1", vehicle: "Coach", seats: 18, price: 42000, currency: "₦", pickup: "Jibowu Park, Lagos" },
    { id: "t5", from: "accra", to: "capecoast", date: "2026-12-27", time: "08:00", operator: "op3", vehicle: "Coach", seats: 9, price: 80, currency: "GH₵", pickup: "Circle, Accra" },
    { id: "t6", from: "accra", to: "elmina", date: "2026-12-28", time: "09:15", operator: "op3", vehicle: "Minibus", seats: 6, price: 95, currency: "GH₵", pickup: "Circle, Accra" },
    { id: "t7", from: "cotonou", to: "ouidah", date: "2026-12-27", time: "10:00", operator: "op2", vehicle: "Minibus", seats: 7, price: 2500, currency: "CFA", pickup: "Dantokpa, Cotonou" },
    { id: "t8", from: "lome", to: "kpalime", date: "2026-12-28", time: "07:30", operator: "op2", vehicle: "Minibus", seats: 5, price: 3500, currency: "CFA", pickup: "Grand Marché, Lomé" },
    { id: "t9", from: "abidjan", to: "bassam", date: "2026-12-27", time: "11:00", operator: "op4", vehicle: "Car", seats: 3, price: 4000, currency: "CFA", pickup: "Plateau, Abidjan" },
    { id: "t10", from: "lagos", to: "ibadan", date: "2026-12-27", time: "09:00", operator: "op1", vehicle: "Coach", seats: 22, price: 6500, currency: "₦", pickup: "Ojota, Lagos" },
    { id: "t11", from: "lagos", to: "abuja", date: "2026-12-30", time: "20:00", operator: "op1", vehicle: "Coach", seats: 15, price: 24000, currency: "₦", pickup: "Jibowu Park, Lagos" },
    { id: "t12", from: "lagos", to: "cotonou", date: "2026-12-27", time: "08:00", operator: "op2", vehicle: "Coach", seats: 10, price: 18000, currency: "₦", pickup: "Seme border coach, Lagos" }
  ],
  listings: [
    { id: "L1", role: "Seller", item: "Cassava chips", cat: "Food & farming", unit: "Cartons", min: 10, stock: 80, price: 8500, currency: "₦", market: "ng", city: "Lagos", who: "Amina Foods", verified: true, rating: 4.8, reviews: 42, icon: "🌾", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Cassava_Flakes.jpg?width=800" },
    { id: "L2", role: "Seller", item: "Palm oil", cat: "Food & farming", unit: "Dozens", min: 5, stock: 40, price: 22000, currency: "₦", market: "ng", city: "Ibadan", who: "Oyo Mills", verified: true, rating: 4.6, reviews: 19, icon: "🛢️", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Palm_oil.jpg?width=800" },
    { id: "L3", role: "Seller", item: "Ankara fabrics", cat: "Fashion", unit: "Bulk", min: 20, stock: 200, price: 4500, currency: "₦", market: "ng", city: "Lagos", who: "Balogun Textiles", verified: true, rating: 4.9, reviews: 88, icon: "👗", image: "https://commons.wikimedia.org/wiki/Special:FilePath/African_Waxprints,_West_Africa.jpg?width=800" },
    { id: "L4", role: "Seller", item: "Phone chargers", cat: "Phones & tablets", unit: "Cartons", min: 10, stock: 60, price: 18000, currency: "₦", market: "ng", city: "Lagos", who: "Alaba Digital", verified: false, rating: 4.2, reviews: 11, icon: "🔌", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mobile_phone_charger_(2249583565).jpg?width=800" },
    { id: "L5", role: "Supplier", item: "Cashew nuts", cat: "Food & farming", unit: "Tonnes", min: 1, stock: 12, price: 1450000, currency: "₦", market: "ng", city: "Ibadan", who: "West Nut Co", verified: true, rating: 4.7, reviews: 15, icon: "🥜", grade: "W320 · 8% moisture", origin: "Oyo", pack: "Bagged", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Cashew_nut_in_Ghana.jpg?width=800" },
    { id: "L6", role: "Supplier", item: "Soybeans", cat: "Food & farming", unit: "Trucks", min: 1, stock: 4, price: 9800000, currency: "₦", market: "ng", city: "Abuja", who: "Sahel Grain", verified: true, rating: 4.5, reviews: 9, icon: "🫘", grade: "FAQ · 10% moisture", origin: "Niger", pack: "Loose in truck", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Soybean.USDA.jpg?width=800" },
    { id: "L7", role: "Seller", item: "Rice", cat: "Food & farming", unit: "Cartons", min: 8, stock: 50, price: 28000, currency: "CFA", market: "bj", city: "Cotonou", who: "Dantokpa Rice", verified: true, rating: 4.4, reviews: 21, icon: "🍚", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Rice_sacks.jpg?width=800" },
    { id: "L8", role: "Seller", item: "Cement", cat: "Building & repair", unit: "Bulk", min: 50, stock: 400, price: 5200, currency: "CFA", market: "tg", city: "Lomé", who: "Lomé Build", verified: true, rating: 4.3, reviews: 17, icon: "🧱", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Portland_Cement_Bags.jpg?width=800" },
    { id: "L9", role: "Seller", item: "Cooking pots", cat: "Home & furniture", unit: "Dozens", min: 4, stock: 30, price: 420, currency: "GH₵", market: "gh", city: "Accra", who: "Makola Home", verified: true, rating: 4.6, reviews: 27, icon: "🍳", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pots_for_sale_in_Kenya.jpg?width=800" },
    { id: "L10", role: "Seller", item: "LED bulbs", cat: "Electronics", unit: "Cartons", min: 6, stock: 70, price: 310, currency: "GH₵", market: "gh", city: "Accra", who: "Circle Electric", verified: false, rating: 4.1, reviews: 8, icon: "💡", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Led-lampa.jpg?width=800" },
    { id: "L11", role: "Supplier", item: "Sesame seeds", cat: "Food & farming", unit: "Tonnes", min: 1, stock: 9, price: 780000, currency: "CFA", market: "ci", city: "Abidjan", who: "Lagune Export", verified: true, rating: 4.8, reviews: 12, icon: "🌾", grade: "99% purity", origin: "Savanes", pack: "Container", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sesame-Seeds.jpg?width=800" },
    { id: "L12", role: "Seller", item: "Plastic chairs", cat: "Home & furniture", unit: "Dozens", min: 5, stock: 25, price: 36000, currency: "CFA", market: "ci", city: "Abidjan", who: "Treichville Plastics", verified: true, rating: 4.4, reviews: 14, icon: "🪑", image: "https://commons.wikimedia.org/wiki/Special:FilePath/A_plastic_chair.jpg?width=800" },
    { id: "L13", role: "Seller", item: "Tyres", cat: "Vehicles & parts", unit: "Bulk", min: 8, stock: 40, price: 45000, currency: "₦", market: "ng", city: "Lagos", who: "Ladipo Tyres", verified: true, rating: 4.5, reviews: 33, icon: "🛞", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Large_tyre.jpg?width=800" },
    { id: "L14", role: "Seller", item: "Exercise books", cat: "Office & school", unit: "Cartons", min: 10, stock: 90, price: 12000, currency: "₦", market: "ng", city: "Ibadan", who: "Ibadan Paper", verified: true, rating: 4.7, reviews: 24, icon: "📚", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Notebooks.jpg?width=800" }
  ],
  suppliers: [
    { id: "S1", name: "West Nut Co", city: "Ibadan", market: "ng", goods: "Cashew nuts, groundnuts", phone: "0803 111 2201" },
    { id: "S2", name: "Sahel Grain", city: "Abuja", market: "ng", goods: "Soybeans, maize, rice", phone: "0806 440 1188" },
    { id: "S3", name: "Dantokpa Supply", city: "Cotonou", market: "bj", goods: "Rice, tomato paste, oil", phone: "97 20 11 44" },
    { id: "S4", name: "Grand Marché Wholesale", city: "Lomé", market: "tg", goods: "Tomato paste, chargers, cement", phone: "90 12 45 67" },
    { id: "S5", name: "Makola Bulk Desk", city: "Accra", market: "gh", goods: "Engine oil, pots, school goods", phone: "024 555 0192" },
    { id: "S6", name: "Lagune Export", city: "Abidjan", market: "ci", goods: "Sesame, cement, plastics", phone: "07 08 19 22 10" }
  ],
  wanted: [
    { id: "W1", item: "Tomato paste", qty: "40 cartons", city: "Lomé", market: "tg", who: "Kossi Mart" },
    { id: "W2", item: "Engine oil", qty: "15 cartons", city: "Accra", market: "gh", who: "Circle Motors" },
    { id: "W3", item: "School bags", qty: "20 dozens", city: "Lagos", market: "ng", who: "Ikeja Supplies" },
    { id: "W4", item: "Rice", qty: "30 cartons", city: "Cotonou", market: "bj", who: "Dantokpa Foods" },
    { id: "W5", item: "Cement", qty: "80 bags", city: "Abidjan", market: "ci", who: "Treichville Build" },
    { id: "W6", item: "Phone chargers", qty: "12 cartons", city: "Lomé", market: "tg", who: "Grand Marché Tech" },
    { id: "W7", item: "Palm oil", qty: "25 kegs (25L)", city: "Lagos", market: "ng", who: "Balogun Provisions" },
    { id: "W8", item: "Soybeans", qty: "3 tonnes", city: "Abuja", market: "ng", who: "Garki Agro Hub" },
    { id: "W9", item: "Car tyres (195/65R15)", qty: "40 pieces", city: "Ibadan", market: "ng", who: "Challenge Auto" },
    { id: "W10", item: "Exercise books", qty: "50 cartons", city: "Lagos", market: "ng", who: "Yaba Bookshop" },
    { id: "W11", item: "LED bulbs (15W)", qty: "30 cartons", city: "Cotonou", market: "bj", who: "Ganvié Hardware" },
    { id: "W12", item: "Ankara wax prints", qty: "60 bundles", city: "Ouidah", market: "bj", who: "Ouidah Textiles" },
    { id: "W13", item: "Plastic chairs", qty: "15 dozens", city: "Lomé", market: "tg", who: "Adidogomé Events" },
    { id: "W14", item: "Cooking pots", qty: "18 sets", city: "Accra", market: "gh", who: "Makola Kitchens" },
    { id: "W15", item: "Cashew nuts (raw)", qty: "2 tonnes", city: "Cape Coast", market: "gh", who: "Central Coast Agro" },
    { id: "W16", item: "Spaghetti", qty: "45 cartons", city: "Abidjan", market: "ci", who: "Adjamé Wholesale" },
    { id: "W17", item: "Solar floodlights", qty: "25 cartons", city: "Abidjan", market: "ci", who: "Cocody Lights" }
  ],
  agents: [
    { id: "A1", name: "Bisi Drop Shop", market: "Trade Fair Complex", shop: "ASPAMDA 214", hours: "Morning to evening", status: "Approved", city: "Lagos" },
    { id: "A2", name: "Alaba Hub", market: "Alaba International", shop: "Electronics gate", hours: "Morning only", status: "Approved", city: "Lagos" },
    { id: "A3", name: "Dantokpa Desk", market: "Dantokpa Market", shop: "Main gate 8", hours: "Morning to evening", status: "Pending", city: "Cotonou" }
  ],
  banks: {
    "₦": [
      { bank: "Guaranty Trust Bank", name: "Krossa Collections NG", number: "0123456789", note: "Naira account" },
      { bank: "Access Bank", name: "Krossa Collections NG", number: "0987654321", note: "Naira account" }
    ],
    "GH₵": [
      { bank: "GCB Bank", name: "Krossa Collections GH", number: "1234567890123", note: "Cedi account" },
      { bank: "Ecobank Ghana", name: "Krossa Collections GH", number: "9876543210987", note: "Cedi account" }
    ],
    "CFA": [
      { bank: "Ecobank", name: "Krossa Collections CFA", number: "CI12 3456 7890 1234", note: "CFA account" },
      { bank: "Orabank", name: "Krossa Collections CFA", number: "TG98 7654 3210 9876", note: "CFA account" }
    ]
  },
  orders: [
    { id: "KR-2041", type: "Ride", title: "Lagos to Lomé · Coastline Coaches", status: "Paid", amount: "₦ 56,000", date: "27 Dec 2026", from: "Lagos", to: "Lomé", operator: "Coastline Coaches", time: "06:30", pickup: "Jibowu Park, Lagos", vehicle: "Coach", pax: 2 },
    { id: "KR-2038", type: "Ride", title: "Lagos to Accra · Coastline Coaches", status: "Paid", amount: "₦ 42,000", date: "28 Dec 2026", from: "Lagos", to: "Accra", operator: "Coastline Coaches", time: "05:45", pickup: "Jibowu Park, Lagos", vehicle: "Coach", pax: 1 },
    { id: "KR-2034", type: "Ride", title: "Accra to Cape Coast · Volta Express", status: "Paid", amount: "GH₵ 80", date: "27 Dec 2026", from: "Accra", to: "Cape Coast", operator: "Volta Express", time: "08:00", pickup: "Circle, Accra", vehicle: "Coach", pax: 1 },
    { id: "KR-2029", type: "Ride", title: "Lagos to Cotonou · Sahel Link", status: "On the road", amount: "₦ 18,000", date: "26 Dec 2026", from: "Lagos", to: "Cotonou", operator: "Sahel Link", time: "08:00", pickup: "Seme border coach, Lagos", vehicle: "Coach", pax: 1 },
    { id: "KR-2022", type: "Ride", title: "Lagos to Ibadan · Coastline Coaches", status: "Delivered", amount: "₦ 13,000", date: "22 Dec 2026", from: "Lagos", to: "Ibadan", operator: "Coastline Coaches", time: "09:00", pickup: "Ojota, Lagos", vehicle: "Coach", pax: 2 },
    { id: "KR-2016", type: "Ride", title: "Cotonou to Ouidah · Sahel Link", status: "Delivered", amount: "CFA 2,500", date: "18 Dec 2026", from: "Cotonou", to: "Ouidah", operator: "Sahel Link", time: "10:00", pickup: "Dantokpa, Cotonou", vehicle: "Minibus", pax: 1 },
    { id: "KR-2008", type: "Ride", title: "Abidjan to Grand-Bassam · Lagune Motors", status: "Cancelled", amount: "CFA 4,000", date: "12 Dec 2026", from: "Abidjan", to: "Grand-Bassam", operator: "Lagune Motors", time: "11:00", pickup: "Plateau, Abidjan", vehicle: "Car", pax: 1 },

    { id: "KR-2043", type: "Goods", title: "Cassava chips · 10 cartons", status: "Awaiting payment", amount: "₦ 85,000", date: "26 Dec 2026", item: "Cassava chips", qty: "10 cartons", seller: "Amina Foods", city: "Lagos", delivery: "Pickup at Trade Fair desk" },
    { id: "KR-2039", type: "Market", title: "Palm oil · 5 dozens", status: "Paid", amount: "₦ 110,000", date: "25 Dec 2026", item: "Palm oil", qty: "5 dozens", seller: "Oyo Mills", city: "Ibadan", delivery: "Hold at seller stall" },
    { id: "KR-2035", type: "Goods", title: "Ankara fabrics · 20 bulk", status: "Paid", amount: "₦ 90,000", date: "24 Dec 2026", item: "Ankara fabrics", qty: "20 bulk", seller: "Balogun Textiles", city: "Lagos", delivery: "Agent pickup, Balogun" },
    { id: "KR-2031", type: "Goods", title: "Rice · 8 cartons", status: "On the road", amount: "CFA 224,000", date: "23 Dec 2026", item: "Rice", qty: "8 cartons", seller: "Dantokpa Rice", city: "Cotonou", delivery: "Send on to Lomé" },
    { id: "KR-2026", type: "Goods", title: "Cooking pots · 4 dozens", status: "Delivered", amount: "GH₵ 1,680", date: "20 Dec 2026", item: "Cooking pots", qty: "4 dozens", seller: "Makola Home", city: "Accra", delivery: "Collected at Makola" },
    { id: "KR-2019", type: "Goods", title: "Cement · 50 bulk", status: "Paid", amount: "CFA 260,000", date: "17 Dec 2026", item: "Cement", qty: "50 bags", seller: "Lomé Build", city: "Lomé", delivery: "Site drop, Grand Marché" },
    { id: "KR-2011", type: "Goods", title: "Tyres · 8 bulk", status: "Cancelled", amount: "₦ 360,000", date: "11 Dec 2026", item: "Tyres", qty: "8 bulk", seller: "Ladipo Tyres", city: "Lagos", delivery: "Cancelled before pickup" },

    { id: "KR-2042", type: "Package", title: "Medium carton · Trade Fair to Accra", status: "On the road", amount: "₦ 18,400", date: "26 Dec 2026", pack: "Medium carton", from: "Trade Fair Complex, Lagos", to: "Accra", checkpoint: "Left Seme border", recipient: "Kofi Mensah" },
    { id: "KR-2040", type: "Send", title: "Envelope · Lagos to Lomé", status: "Paid", amount: "₦ 2,500", date: "26 Dec 2026", pack: "Envelope", from: "Jibowu, Lagos", to: "Lomé", checkpoint: "Waiting for pickup", recipient: "Ama Boateng" },
    { id: "KR-2036", type: "Package", title: "Small carton · Cotonou to Accra", status: "On the road", amount: "CFA 6,200", date: "25 Dec 2026", pack: "Small carton", from: "Dantokpa, Cotonou", to: "Accra", checkpoint: "Crossed Aflao", recipient: "Efua Addo" },
    { id: "KR-2032", type: "Package", title: "Sack · Ibadan to Lagos", status: "Delivered", amount: "₦ 18,000", date: "23 Dec 2026", pack: "Sack", from: "Bodija, Ibadan", to: "Lagos", checkpoint: "Recipient confirmed", recipient: "Bisi Drop Shop" },
    { id: "KR-2027", type: "Package", title: "Large carton · Accra to Lomé", status: "Paid", amount: "GH₵ 240", date: "21 Dec 2026", pack: "Large carton", from: "Circle, Accra", to: "Lomé", checkpoint: "At origin desk", recipient: "Kossi Mart" },
    { id: "KR-2021", type: "Package", title: "Full truck · Lagos to Abidjan", status: "On the road", amount: "₦ 250,000", date: "19 Dec 2026", pack: "Full truck", from: "Trade Fair, Lagos", to: "Abidjan", checkpoint: "Held at Elubo", recipient: "Lagune Export" },
    { id: "KR-2014", type: "Package", title: "Medium carton · Lomé to Lagos", status: "Cancelled", amount: "CFA 8,500", date: "14 Dec 2026", pack: "Medium carton", from: "Grand Marché, Lomé", to: "Lagos", checkpoint: "Cancelled before pickup", recipient: "Amina Yusuf" }
  ],
  admin: {
    users: [
      { name: "Amina Yusuf", role: "Buyer", status: "Verified", city: "Lagos" },
      { name: "Kofi Mensah", role: "Seller", status: "Verified", city: "Accra" },
      { name: "Jean-Luc", role: "Operator", status: "Pending", city: "Cotonou" }
    ],
    disputes: [
      { id: "D-19", order: "KR-2033", reason: "Carton arrived wet", status: "Hold" },
      { id: "D-20", order: "KR-2028", reason: "Trip cancelled by operator", status: "Refund due" }
    ],
    feedback: [
      { from: "Amina", text: "Please add more evening coaches to Lomé." },
      { from: "Kofi", text: "Ghana market prices should stay in cedis." }
    ]
  }
};
