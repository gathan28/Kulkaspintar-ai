// Predefined ingredients with categories, icons, and default expiration in days
const PRESETS_INGREDIENTS = [
  // Protein
  { id: 'ayam', name: 'Ayam', category: 'protein', icon: '🍗', shelfLife: 3 },
  { id: 'daging_sapi', name: 'Daging Sapi', category: 'protein', icon: '🥩', shelfLife: 4 },
  { id: 'telur', name: 'Telur', category: 'protein', icon: '🥚', shelfLife: 14 },
  { id: 'tahu', name: 'Tahu', category: 'protein', icon: '⬜', shelfLife: 5 },
  { id: 'tempe', name: 'Tempe', category: 'protein', icon: '🤎', shelfLife: 4 },
  { id: 'ikan', name: 'Ikan', category: 'protein', icon: '🐟', shelfLife: 2 },
  { id: 'sosis', name: 'Sosis', category: 'protein', icon: '🌭', shelfLife: 7 },
  { id: 'bakso', name: 'Bakso', category: 'protein', icon: '🧆', shelfLife: 5 },

  // Sayuran (Vegetables)
  { id: 'wortel', name: 'Wortel', category: 'vegetable', icon: '🥕', shelfLife: 10 },
  { id: 'brokoli', name: 'Brokoli', category: 'vegetable', icon: '🥦', shelfLife: 5 },
  { id: 'bayam', name: 'Bayam', category: 'vegetable', icon: '🌿', shelfLife: 2 },
  { id: 'tomat', name: 'Tomat', category: 'vegetable', icon: '🍅', shelfLife: 7 },
  { id: 'kentang', name: 'Kentang', category: 'vegetable', icon: '🥔', shelfLife: 21 },
  { id: 'cabai', name: 'Cabai', category: 'vegetable', icon: '🌶️', shelfLife: 7 },
  { id: 'bawang_putih', name: 'Bawang Putih', category: 'vegetable', icon: '🧄', shelfLife: 30 },
  { id: 'bawang_bombay', name: 'Bawang Bombay', category: 'vegetable', icon: '🧅', shelfLife: 21 },
  { id: 'daun_bawang', name: 'Daun Bawang', category: 'vegetable', icon: '🌱', shelfLife: 4 },

  // Susu & Olahan (Dairy & Eggs)
  { id: 'susu', name: 'Susu', category: 'dairy', icon: '🥛', shelfLife: 5 },
  { id: 'keju', name: 'Keju', category: 'dairy', icon: '🧀', shelfLife: 14 },
  { id: 'mentega', name: 'Mentega', category: 'dairy', icon: '🧈', shelfLife: 30 },

  // Karbohidrat (Carbs)
  { id: 'nasi', name: 'Nasi', category: 'carbs', icon: '🍚', shelfLife: 2 },
  { id: 'mie', name: 'Mie Instan/Basah', category: 'carbs', icon: '🍜', shelfLife: 60 },
  { id: 'roti', name: 'Roti Tawar', category: 'carbs', icon: '🍞', shelfLife: 5 },
  { id: 'pasta', name: 'Pasta/Makaroni', category: 'carbs', icon: '🍝', shelfLife: 180 },

  // Saus & Bumbu (Sauces & Condiments)
  { id: 'kecap_manis', name: 'Kecap Manis', category: 'sauce', icon: '🍯', shelfLife: 90 },
  { id: 'saus_sambal', name: 'Saus Sambal', category: 'sauce', icon: '🔥', shelfLife: 90 },
  { id: 'mayones', name: 'Mayones', category: 'sauce', icon: '🧴', shelfLife: 30 }
];

// Preset recipes with ingredients requirements (primary and secondary)
const PRESET_RECIPES = [
  {
    id: 'nasi_goreng',
    name: 'Nasi Goreng Kulkas Istimewa',
    description: 'Solusi terbaik untuk menghabiskan nasi sisa dan sayuran di kulkas. Praktis, lezat, dan mengenyangkan!',
    time: 15,
    difficulty: 'Mudah',
    image: 'nasi_goreng',
    required: ['nasi', 'bawang_putih', 'telur'],
    optional: ['ayam', 'wortel', 'cabai', 'bawang_bombay', 'kecap_manis', 'saus_sambal', 'sosis', 'bakso', 'daun_bawang'],
    instructions: [
      'Cincang halus bawang putih, bawang bombay, dan cabai jika ingin pedas.',
      'Panaskan wajan dengan sedikit minyak atau mentega. Tumis bawang putih dan bawang bombay hingga harum.',
      'Masukkan telur, lalu orak-arik hingga setengah matang.',
      'Jika ada ayam, sosis, bakso, atau wortel cincang, masukkan sekarang dan tumis hingga matang.',
      'Masukkan nasi dingin. Aduk rata dengan api besar.',
      'Tambahkan kecap manis, garam, lada, dan saus sambal sesuai selera. Aduk hingga nasi berwarna kecokelatan merata.',
      'Sajikan hangat dengan taburan daun bawang iris di atasnya.'
    ],
    nutrition: { calories: 450, protein: 12, carbs: 65, fat: 15 }
  },
  {
    id: 'mie_goreng_mewah',
    name: 'Mie Goreng Kulkas Mewah',
    description: 'Ubah mie instan biasa menjadi hidangan mewah dan sehat dengan tambahan sayur dan protein dari kulkas.',
    time: 15,
    difficulty: 'Mudah',
    image: 'mie_goreng',
    required: ['mie', 'telur', 'bawang_putih'],
    optional: ['ayam', 'wortel', 'cabai', 'bayam', 'brokoli', 'bawang_bombay', 'mentega', 'kecap_manis', 'sosis', 'bakso'],
    instructions: [
      'Rebus mie instan atau mie basah hingga setengah matang, lalu tiriskan dan sisihkan.',
      'Tumis bawang putih dan bawang bombay dengan mentega atau minyak hingga harum.',
      'Masukkan irisan ayam, sosis, bakso, dan wortel. Tumis hingga protein berubah warna dan matang.',
      'Masukkan sayuran hijau seperti bayam atau brokoli. Masak hingga agak layu.',
      'Masukkan telur di sisi wajan, orak-arik hingga matang.',
      'Masukkan mie yang sudah ditiriskan. Tambahkan bumbu mie instan (atau kecap manis, garam, lada, saus jika mie biasa).',
      'Aduk cepat dengan api besar hingga bumbu tercampur rata. Sajikan selagi hangat!'
    ],
    nutrition: { calories: 480, protein: 14, carbs: 60, fat: 18 }
  },
  {
    id: 'tumis_sayur_sehat',
    name: 'Tumis Capcay Sayur Sehat',
    description: 'Tumisan sayur segar berkuah kental yang sangat bernutrisi, cocok untuk membersihkan stok sayuran kulkas.',
    time: 20,
    difficulty: 'Mudah',
    image: 'tumis_sayur',
    required: ['wortel', 'brokoli', 'bawang_putih'],
    optional: ['tomat', 'cabai', 'bawang_bombay', 'tahu', 'tempe', 'ayam', 'bakso', 'sosis', 'daun_bawang'],
    instructions: [
      'Potong wortel tipis menyerong dan potong brokoli per kuntum. Cuci bersih.',
      'Geprek dan cincang halus bawang putih dan bawang bombay.',
      'Tumis bawang putih dan bawang bombay hingga harum. Masukkan ayam atau bakso/sosis jika ada.',
      'Masukkan wortel terlebih dahulu karena teksturnya lebih keras, tambahkan sedikit air. Tutup wajan sebentar.',
      'Setelah wortel agak empuk, masukkan brokoli, tomat, dan tahu/tempe.',
      'Bumbui dengan garam, gula, lada, dan sedikit kecap manis (atau saus tiram jika ada).',
      'Masak hingga sayur matang namun tetap renyah. Sajikan hangat.'
    ],
    nutrition: { calories: 180, protein: 8, carbs: 22, fat: 6 }
  },
  {
    id: 'telur_dadar_gulung',
    name: 'Telur Dadar Gulung Spesial (Gyeran-mari)',
    description: 'Telur dadar gulung ala Korea dengan tekstur lembut di dalam, padat di luar, lengkap dengan potongan sayuran berwarna-warni.',
    time: 10,
    difficulty: 'Sedang',
    image: 'telur_dadar',
    required: ['telur', 'bawang_putih'],
    optional: ['keju', 'wortel', 'tomat', 'cabai', 'susu', 'mentega', 'daun_bawang'],
    instructions: [
      'Kocok lepas telur dalam mangkuk. Jika ada susu, tambahkan 2 sendok makan susu cair agar tekstur lebih lembut.',
      'Cincang sangat halus wortel, daun bawang, tomat, bawang putih, dan cabai. Masukkan ke dalam adonan telur.',
      'Tambahkan garam, lada bubuk, dan keju parut (jika ada). Aduk hingga rata.',
      'Panaskan wajan anti lengket datar dengan sedikit mentega atau minyak di atas api kecil.',
      'Tuangkan sepertiga adonan telur, ratakan. Saat telur setengah matang, gulung perlahan ke satu sisi wajan namun jangan sampai putus.',
      'Geser gulungan telur ke ujung wajan, tuang lagi sepertiga adonan di area yang kosong. Sambungkan gulungan pertama dengan adonan baru.',
      'Ulangi proses hingga adonan habis dan membentuk gulungan tebal. Masak hingga seluruh bagian matang.',
      'Angkat, biarkan agak dingin, lalu potong-potong setebal 2 cm sebelum disajikan.'
    ],
    nutrition: { calories: 220, protein: 14, carbs: 4, fat: 16 }
  },
  {
    id: 'sup_ayam_hangat',
    name: 'Sup Ayam Kulkas Penghangat Tubuh',
    description: 'Sup kaldu ayam bening yang segar dengan sayuran hangat. Sangat baik untuk kesehatan dan mudah dibuat.',
    time: 30,
    difficulty: 'Mudah',
    image: 'sup_ayam',
    required: ['ayam', 'wortel', 'bawang_putih'],
    optional: ['brokoli', 'tomat', 'kentang', 'daun_bawang', 'bawang_bombay'],
    instructions: [
      'Rebus ayam dalam air mendidih untuk membuat kaldu. Buang busa yang mengapung di permukaan air agar kuah bening.',
      'Tumis bawang putih cincang dan bawang bombay di wajan terpisah hingga harum, lalu masukkan tumisan ke dalam air rebusan ayam.',
      'Masukkan kentang dan wortel yang sudah dipotong-potong ke dalam sup karena membutuhkan waktu lebih lama untuk empuk.',
      'Setelah kentang agak empuk, masukkan potongan ayam, brokoli, dan tomat.',
      'Tambahkan garam, gula, lada bubuk, dan kaldu bubuk secukupnya. Koreksi rasa.',
      'Masak hingga sayuran matang. Sesaat sebelum dimatikan, taburkan irisan daun bawang. Sajikan selagi panas.'
    ],
    nutrition: { calories: 280, protein: 22, carbs: 18, fat: 12 }
  },
  {
    id: 'ayam_goreng_mentega',
    name: 'Ayam Goreng Saus Mentega',
    description: 'Ayam goreng renyah yang dibalur dengan saus mentega manis gurih dan bawang bombay karamel melimpah.',
    time: 25,
    difficulty: 'Sedang',
    image: 'ayam_mentega',
    required: ['ayam', 'mentega', 'bawang_putih', 'bawang_bombay'],
    optional: ['kecap_manis', 'cabai', 'tomat', 'saus_sambal'],
    instructions: [
      'Potong ayam menjadi ukuran kecil. Bumbui dengan sedikit garam dan merica, lalu goreng hingga matang kecokelatan. Tiriskan.',
      'Panaskan mentega dalam jumlah cukup banyak (sekitar 2-3 sendok makan). Tumis bawang putih cincang dan bawang bombay yang diiris tebal hingga layu.',
      'Masukkan cabai iris jika menyukai rasa agak pedas.',
      'Tambahkan kecap manis, saus sambal, garam, lada bubuk, dan sedikit air. Masak hingga saus meletup-letup.',
      'Masukkan ayam goreng ke dalam saus mentega. Aduk cepat hingga saus membalut ayam secara merata.',
      'Sajikan dengan nasi putih hangat.'
    ],
    nutrition: { calories: 410, protein: 24, carbs: 12, fat: 28 }
  },
  {
    id: 'semur_tahu_tempe',
    name: 'Semur Tahu Tempe Kecap Manis',
    description: 'Masakan rumahan klasik Indonesia yang ekonomis, manis, gurih, dan meresap sempurna hingga ke dalam tahu tempe.',
    time: 25,
    difficulty: 'Mudah',
    image: 'semur_tahu_tempe',
    required: ['tahu', 'tempe', 'bawang_putih', 'kecap_manis'],
    optional: ['tomat', 'cabai', 'bawang_bombay', 'kentang'],
    instructions: [
      'Potong tahu dan tempe berbentuk dadu atau segitiga. Goreng setengah matang agar tidak mudah hancur saat disemur.',
      'Haluskan atau cincang halus bawang putih dan cabai. Iris bawang bombay.',
      'Tumis bawang putih dan bawang bombay hingga harum. Masukkan kentang jika ada.',
      'Masukkan tahu dan tempe yang sudah digoreng. Aduk rata.',
      'Tuangkan kecap manis secukupnya, garam, lada bubuk, dan tuangkan air hingga tahu tempe terendam.',
      'Masak dengan api sedang hingga kuah menyusut setengahnya dan meresap ke dalam tahu tempe.',
      'Masukkan potongan tomat segar sesaat sebelum diangkat untuk memberikan rasa segar asam alami.'
    ],
    nutrition: { calories: 290, protein: 16, carbs: 32, fat: 10 }
  },
  {
    id: 'mac_and_cheese',
    name: 'Mac & Cheese Kulkas Kilat',
    description: 'Sajian pasta creamy yang super gurih dan cheesy, dibuat dengan bahan sederhana yang ada di kulkas.',
    time: 15,
    difficulty: 'Sedang',
    image: 'mac_cheese',
    required: ['pasta', 'keju', 'susu', 'mentega'],
    optional: ['ayam', 'sosis', 'bakso', 'brokoli', 'bawang_bombay', 'bawang_putih'],
    instructions: [
      'Rebus makaroni atau pasta jenis lain dalam air mendidih yang diberi sedikit garam hingga al dente (matang kenyal). Tiriskan.',
      'Tumis bawang putih dan bawang bombay cincang dengan mentega hingga layu dan wangi. Masukkan irisan sosis atau ayam, tumis hingga matang.',
      'Jika memakai brokoli, masukkan kuntum brokoli kecil dan tumis sebentar.',
      'Tuang susu cair hangat ke wajan, lalu masukkan keju parut (bisa keju cheddar atau quick melt). Aduk terus hingga keju meleleh dan saus mengental dengan api kecil.',
      'Masukkan pasta yang sudah direbus ke dalam saus keju. Aduk rata hingga seluruh pasta terbalut saus creamy.',
      'Tambahkan lada bubuk dan sedikit garam jika dirasa kurang asin. Sajikan hangat.'
    ],
    nutrition: { calories: 520, protein: 18, carbs: 55, fat: 24 }
  },
  {
    id: 'roti_panggang_keju',
    name: 'Roti Panggang Keju Leleh & Telur',
    description: 'Sandwich panggang hangat bermentega dengan isian telur mata sapi dadakan dan keju mulur yang memanjakan lidah.',
    time: 10,
    difficulty: 'Mudah',
    image: 'roti_keju',
    required: ['roti', 'keju', 'mentega'],
    optional: ['tomat', 'telur', 'saus_sambal', 'bawang_bombay', 'mayones'],
    instructions: [
      'Oleskan mentega secara merata di kedua sisi roti tawar.',
      'Buat telur mata sapi setengah matang atau matang di wajan terpisah dengan sedikit mentega. Angkat.',
      'Letakkan satu lembar roti tawar di atas teflon dengan api kecil. Letakkan telur di atasnya, tambahkan irisan tomat, bawang bombay, keju parut/lembaran, saus sambal, dan mayones.',
      'Tutup dengan lembaran roti tawar lainnya.',
      'Panggang hingga roti bagian bawah berwarna kecokelatan dan renyah, lalu balik secara perlahan.',
      'Panggang sisi satunya hingga keju di dalam meleleh sempurna. Angkat, potong diagonal, dan sajikan.'
    ],
    nutrition: { calories: 360, protein: 12, carbs: 28, fat: 22 }
  },
  {
    id: 'tahu_cabe_garam',
    name: 'Tahu Cabe Garam Krispi',
    description: 'Camilan atau lauk yang sangat populer! Tahu goreng krispi yang ditumis kering dengan bawang putih melimpah, cabai, dan garam gurih.',
    time: 15,
    difficulty: 'Mudah',
    image: 'tahu_cabe',
    required: ['tahu', 'bawang_putih', 'cabai'],
    optional: ['daun_bawang', 'mentega'],
    instructions: [
      'Potong tahu putih ukuran sekali suap. Lumuri dengan sedikit garam. Jika ada tepung maizena/terigu, balurkan tipis-tipis agar krispi (opsional).',
      'Goreng tahu dalam minyak panas hingga berkulit kering garing. Tiriskan.',
      'Cincang halus bawang putih dalam jumlah banyak, iris tipis cabai rawit merah dan daun bawang.',
      'Panaskan sedikit mentega atau minyak. Tumis bawang putih cincang dengan api kecil hingga harum dan mulai berwarna keemasan (jangan sampai gosong).',
      'Masukkan irisan cabai rawit dan daun bawang. Tumis sebentar hingga layu.',
      'Masukkan tahu goreng krispi. Bumbui dengan garam dan sedikit kaldu bubuk.',
      'Aduk cepat hingga bumbu menempel pada tahu dan kering. Angkat dan sajikan segera.'
    ],
    nutrition: { calories: 190, protein: 10, carbs: 12, fat: 12 }
  }
];

// Helper functions for matching ingredients
function calculateRecipeMatches(userIngredients) {
  const userIngredientIds = userIngredients.map(item => item.id);
  
  return PRESET_RECIPES.map(recipe => {
    // Count matches for required ingredients
    const matchedRequired = recipe.required.filter(reqId => userIngredientIds.includes(reqId));
    const requiredMatchPercent = recipe.required.length > 0 
      ? (matchedRequired.length / recipe.required.length) * 100 
      : 100;
      
    // Count matches for optional ingredients
    const matchedOptional = recipe.optional.filter(optId => userIngredientIds.includes(optId));
    
    // Overall match score
    // Essential ingredients weigh 70%, optional ones weigh 30%
    const requiredWeight = 0.7;
    const optionalWeight = 0.3;
    
    const optionalMatchPercent = recipe.optional.length > 0
      ? (matchedOptional.length / recipe.optional.length) * 100
      : 100;
      
    const overallScore = Math.round((requiredMatchPercent * requiredWeight) + (optionalMatchPercent * optionalWeight));
    
    // Missing required ingredients list
    const missingRequired = recipe.required.filter(reqId => !userIngredientIds.includes(reqId));
    const missingOptional = recipe.optional.filter(optId => !userIngredientIds.includes(optId));
    
    return {
      ...recipe,
      matchScore: overallScore,
      requiredMatched: matchedRequired,
      requiredMissing: missingRequired,
      optionalMatched: matchedOptional,
      optionalMissing: missingOptional,
      canCookNow: missingRequired.length === 0
    };
  }).sort((a, b) => {
    // Sort: 1. Can cook now first, 2. Highest match score first
    if (a.canCookNow !== b.canCookNow) {
      return a.canCookNow ? -1 : 1;
    }
    return b.matchScore - a.matchScore;
  });
}

// Prompt builder for Gemini API integration
function buildGeminiPrompt(ingredients, preferences = '') {
  const ingredientNames = ingredients.map(i => {
    let freshText = '';
    if (i.freshness === 'expiring') freshText = ' (Hampir Kadaluarsa!)';
    if (i.freshness === 'expired') freshText = ' (Sudah Kadaluarsa, abaikan atau gunakan dengan hati-hati)';
    return `${i.name}${freshText}`;
  }).join(', ');

  return `Kamu adalah "Chef Kuki", asisten memasak AI pintar. Pengguna memiliki bahan-bahan berikut di dalam kulkas mereka:
Bahan: ${ingredientNames}

${preferences ? `Preferensi/Pertanyaan tambahan pengguna: ${preferences}` : ''}

Tugasmu adalah membuatkan 2 resep makanan Indonesia kreatif yang BISA dibuat UTAMANYA menggunakan bahan-bahan di atas. 
Jika butuh bahan tambahan minor (seperti garam, minyak, air, atau bumbu dasar), kamu boleh menyertakannya tapi beri tanda (opsional atau bahan dasar dapur). Prioritaskan menggunakan bahan yang diberi tanda "Hampir Kadaluarsa!" untuk mengurangi food waste.

Format responmu harus menggunakan struktur JSON murni agar mudah diparsing oleh website kami. JANGAN gunakan markdown pembungkus json (\`\`\`json ... \`\`\`) jika memungkinkan, atau jika menggunakan markdown, pastikan formatnya valid.
Struktur JSON yang diharapkan adalah array dari objek resep seperti berikut:

[
  {
    "name": "Nama Hidangan Kreatif",
    "description": "Deskripsi singkat yang menggugah selera tentang hidangan ini dan kenapa cocok dengan bahan kulkas mereka.",
    "time": 20, // waktu dalam menit (angka saja)
    "difficulty": "Mudah" // atau "Sedang" atau "Sulit",
    "matchScore": 85, // perkiraan persentase kecocokan dengan bahan di kulkas (angka 0-100)
    "ingredientsUsed": ["Bahan A", "Bahan B"], // bahan dari kulkas yang terpakai
    "additionalIngredients": ["Minyak Goreng", "Garam"], // bahan tambahan yang mungkin dibutuhkan
    "instructions": [
      "Langkah 1...",
      "Langkah 2...",
      "Langkah 3..."
    ],
    "nutrition": {
      "calories": 350,
      "protein": 15,
      "carbs": 40,
      "fat": 12
    }
  }
]

Berikan respon JSON saja dalam Bahasa Indonesia yang santai, ramah, dan profesional layaknya koki ahli.`;
}

// In case we are exporting for node or using directly in browser
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    PRESETS_INGREDIENTS,
    PRESET_RECIPES,
    calculateRecipeMatches,
    buildGeminiPrompt
  };
}
