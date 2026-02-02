const products = [
  { name: "Audi", type: "Машины", price: "40 000 $", img: "https://upload.wikimedia.org/wikipedia/commons/1/19/Audi_A7_Sportback_Genf_2018.jpg" },
  { name: "Lexus", type: "Люкс", price: "85 000 $", img: "https://lh6.googleusercontent.com/proxy/GrZPmYfD_TQdbW5dPB3uf-1PxbYJYhyQHElFiLq84Ag49DQu53mDcu7vUAVTeX6XX903tlv_G1bKD8DsbWW_XVUM87iGL_iuuCbTHJOY2PXLXWS-zUf28UVRJkiObFaUb-eEucGvoOMHaVdM" },
  { name: "Mersedez-Benz ", type: "210", price: "24 000$", img: "https://img.transport.kg/photo/generation_photos/mercedes-benz_e-class_535349.jpg" },
  { name: "Passat", type: "Aвтомат", price: "2 000 $", img: "https://img5.lalafo.com/i/posters/api/3f/f2/21/passat-b5-id-100576885-856541081.jpeg" },
  { name: "toyota", type: " corolla", price: "150 $", img: "https://columbauto.by/upload/iblock/52a/52a82f37aaa73f2207b18532a53532c4.jpg" },
  { name: "Toyota Camry", type: "Машина", price: "35 000 $", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/2025_Toyota_Camry_LE%2C_front_left%2C_05-24-2025.jpg/500px-2025_Toyota_Camry_LE%2C_front_left%2C_05-24-2025.jpg" },
  { name: "jeep", type: "wrangler", price: "120 000 $", img: "https://autoimage.capitalone.com/cms/Auto/assets/images/2486-hero-2024-jeep-wrangler-rubicon-front-quarter.jpg" },
  { name: "KIA", type: "SPOPTAGE", price: "1 800 $", img: "https://s.auto.drom.ru/img5/catalog/photos/fullsize/kia/sportage/kia_sportage_269783.jpg" },
  { name: "porsche", type: " cayenne", price: "900 $", img: "https://hips.hearstapps.com/hmg-prod/images/2025-porsche-cayenne-gts-160-68504e3083082.jpg?crop=0.792xw:0.668xh;0.112xw,0.204xh&resize=2048:*s" },
  { name: "BWM", type: "X5", price: "400 $", img: "https://hips.hearstapps.com/hmg-prod/images/p90495464-1677001974.jpg?crop=0.720xw:0.608xh;0.250xw,0.329xh&resize=1200:*" },
  { name: "Mercedes C-Class", type: "Машина", price: "55 000 $", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFmevV0C1CC7WLEszfKOu3ehjocxkbyzEZlQ&s" },
  { name: "Дом в горах", type: "Квартира", price: "99 000 $", img: "https://i.pinimg.com/236x/b0/83/17/b0831793430f92abacdf072b2524ddc6.jpg" },
];

const container = document.getElementById("cardContainer");

products.forEach(item => {
  const card = document.createElement("div");
  card.classList.add("card");
  card.innerHTML = `
    <img src="${item.img}" alt="${item.name}">
    <div class="card-content">
      <h3>${item.name}</h3>
      <p>Тип: ${item.type}</p>
      <p>Цена: ${item.price}</p>
    </div>
    <button onclick="buyProduct('${item.name}')">Buy</button>
  `;
  container.appendChild(card);
});