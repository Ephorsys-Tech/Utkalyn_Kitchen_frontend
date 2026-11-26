
const foodImages = {
  idli: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=85",
  dosa: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=85",
  poha: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=900&q=85",
  paratha: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=85",
  thali: "https://images.unsplash.com/photo-154 makanan?auto=format&fit=crop&w=900&q=85",
  paneer: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=85",
  biryani: "https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=900&q=85",
  curry: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=85",
  chicken: "https://images.unsplash.com/photo-160 chicken?auto=format&fit=crop&w=900&q=85",
  egg: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=85",
  rice: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=85",
  vegetables: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=85",
};

const dish = (name, description, image) => ({
  name,
  description,
  image,
});

const menuData = {
  Sunday: {
    veg: {
      breakfast: dish("Idli with Sambar", "Soft idlis, fresh sambar and coconut chutney.", foodImages.idli),
      lunch: dish("Veg Thali", "A wholesome combination of rice, dal, sabzi and roti.", foodImages.thali),
      dinner: dish("Paneer Butter Masala", "Creamy paneer curry served with soft Indian bread.", foodImages.paneer),
    },
    nonVeg: {
      breakfast: dish("Egg Sandwich", "A delicious egg sandwich with fresh herbs.", foodImages.egg),
      lunch: dish("Chicken Thali", "Homestyle chicken curry with rice and traditional sides.", foodImages.chicken),
      dinner: dish("Chicken Curry with Roti", "Tender chicken in a rich, flavourful curry.", foodImages.curry),
    },
  },

  Monday: {
    veg: {
      breakfast: dish("Poha", "Light flattened rice tossed with vegetables and spices.", foodImages.poha),
      lunch: dish("Dal Rice with Aloo Fry", "Comforting dal rice with crispy potato fry.", foodImages.rice),
      dinner: dish("Veg Pulao", "Fragrant vegetable rice served with refreshing raita.", foodImages.vegetables),
    },
    nonVeg: {
      breakfast: dish("Boiled Eggs with Toast", "Protein-rich boiled eggs with golden toast.", foodImages.egg),
      lunch: dish("Chicken Curry with Rice", "Traditional chicken curry with steamed rice.", foodImages.curry),
      dinner: dish("Egg Curry with Roti", "Boiled eggs simmered in a spiced curry.", foodImages.egg),
    },
  },

  Tuesday: {
    veg: {
      breakfast: dish("Aloo Paratha", "Stuffed potato paratha served with curd.", foodImages.paratha),
      lunch: dish("Rajma Rice", "Comforting kidney bean curry with steamed rice.", foodImages.rice),
      dinner: dish("Paneer Bhurji", "Spiced paneer served with soft roti.", foodImages.paneer),
    },
    nonVeg: {
      breakfast: dish("Chicken Sandwich", "A hearty sandwich filled with seasoned chicken.", foodImages.chicken),
      lunch: dish("Egg Curry with Rice", "Eggs in a rich Indian curry with rice.", foodImages.egg),
      dinner: dish("Chicken Masala", "Flavourful chicken masala served with fresh roti.", foodImages.curry),
    },
  },

  Wednesday: {
    veg: {
      breakfast: dish("Upma", "Warm semolina upma with vegetables and spices.", foodImages.vegetables),
      lunch: dish("Chole Rice", "Spiced chickpea curry served with steamed rice.", foodImages.rice),
      dinner: dish("Mix Veg with Chapati", "Seasonal vegetables cooked with Indian spices.", foodImages.vegetables),
    },
    nonVeg: {
      breakfast: dish("Masala Omelette", "A fluffy masala omelette with fresh herbs.", foodImages.egg),
      lunch: dish("Chicken Biryani", "Aromatic basmati rice layered with spiced chicken.", foodImages.biryani),
      dinner: dish("Fish Curry with Rice", "Homestyle fish curry served with rice.", foodImages.curry),
    },
  },

  Thursday: {
    veg: {
      breakfast: dish("Dosa with Chutney", "Crispy dosa served with chutney and sambar.", foodImages.dosa),
      lunch: dish("Veg Biryani", "Fragrant vegetable biryani with traditional spices.", foodImages.biryani),
      dinner: dish("Dal Tadka with Roti", "Yellow dal tadka with fresh, soft roti.", foodImages.curry),
    },
    nonVeg: {
      breakfast: dish("Egg Bhurji Paratha", "Spiced scrambled eggs served with paratha.", foodImages.egg),
      lunch: dish("Fish Thali", "Fish curry served with rice and delicious sides.", foodImages.thali),
      dinner: dish("Chicken Biryani", "Aromatic chicken biryani with rich flavours.", foodImages.biryani),
    },
  },

  Friday: {
    veg: {
      breakfast: dish("Chole Kulcha", "Spiced chickpeas paired with soft kulcha.", foodImages.paratha),
      lunch: dish("Paneer Rice Bowl", "Paneer and rice with delicious Indian spices.", foodImages.paneer),
      dinner: dish("Aloo Gobi", "Potato and cauliflower curry served with roti.", foodImages.vegetables),
    },
    nonVeg: {
      breakfast: dish("Chicken Keema Paratha", "Paratha stuffed with flavourful chicken keema.", foodImages.chicken),
      lunch: dish("Chicken Rice Bowl", "Seasoned chicken served over fragrant rice.", foodImages.rice),
      dinner: dish("Egg Biryani", "Aromatic biryani with boiled eggs and spices.", foodImages.biryani),
    },
  },

  Saturday: {
    veg: {
      breakfast: dish("Masala Uttapam", "Soft uttapam topped with fresh vegetables.", foodImages.dosa),
      lunch: dish("Veg Thali", "A balanced vegetarian meal with traditional sides.", foodImages.thali),
      dinner: dish("Matar Paneer", "Paneer and peas curry served with fresh roti.", foodImages.paneer),
    },
    nonVeg: {
      breakfast: dish("Chicken Omelette", "A hearty omelette with seasoned chicken.", foodImages.egg),
      lunch: dish("Chicken Thali", "Chicken curry served with rice and sides.", foodImages.chicken),
      dinner: dish("Fish Fry with Rice", "Crispy fish served with steamed rice.", foodImages.curry),
    },
  },
};

export default menuData;
