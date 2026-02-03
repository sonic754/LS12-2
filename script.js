const products = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    desc: "Apple flagship smartphone with A17 chip",
    price: 1299,
    img: "https://minapi.beemarket.uz/prod-media/productImages/1718103734lqqNrqMoCGRf.webp",
  },
  {
    id: 2,
    name: "Samsung Galaxy S24",
    desc: "Powerful Android phone with amazing camera",
    price: 1199,
    img: "https://olcha.uz/image/700x700/products/cdn_1/supplier/stores/1/2024-04-29/X51mYLRHTnWFVLKqC62QCMXTNIcg3kUEobwOQJVmpQApPhQvQPf53X5glKzb.jpg",
  },
  {
    id: 3,
    name: "MacBook Air M3",
    desc: "Lightweight laptop with Apple M3 chip",
    price: 1499,
    img: "https://mtca.uz/image/cache/catalog/product/notebook/apple/apple-mba13-m2-silver-1-700x500.jpg",
  },
  {
    id: 4,
    name: "Dell XPS 13",
    desc: "Premium ultrabook for developers",
    price: 1399,
    img: "https://olcha.uz/image/600x600/products/2022-08-01/noutbuk-dell-xps-13-9310-i7-1165g7-16512gb-ssd-134-87164-0.jpeg",
  },
  {
    id: 5,
    name: "AirPods Pro 2",
    desc: "Noise cancelling wireless earbuds",
    price: 249,
    img: "https://castore.uz/upload/iblock/21f/n3ik5lagbxqzk61n9g3a05juic2tvl65/besprovodnye-naushniki-airpods-pro-2nd-generation-mtjv3ru-a.webp",
  },
  {
    id: 6,
    name: "Apple Watch Ultra",
    desc: "Smartwatch for extreme sports",
    price: 799,
    img: "https://maxcom.uz/storage/product/sfCqClyAVT7dRCtErDeBgki6miavqZgjt8rmIrLl.png",
  },
  {
    id: 7,
    name: "Sony WH-1000XM5",
    desc: "Best noise cancelling headphones",
    price: 399,
    img: "https://spphone.uz/wp-content/uploads/2024/07/sony_wh1000xm5_black.webp",
  },
  {
    id: 8,
    name: "iPad Pro 12.9",
    desc: "Powerful tablet for design and work",
    price: 1099,
    img: "https://maxcom.uz/storage/product/k1m02UfC3HV5kMDnuWTvdMMCFBacJVQxkqjmtmuT.png",
  },
  {
    id: 9,
    name: "Logitech MX Master 3",
    desc: "Wireless mouse for productivity",
    price: 99,
    img: "https://dl.bs365.uz/storage/products/28303/dP6uaoc2BgNBon8kvS8g.jpg",
  },
  {
    id: 10,
    name: "Keychron K6",
    desc: "Mechanical keyboard with RGB",
    price: 129,
    img: "https://dl.bs365.uz/storage/products/14755/pzz3q9aOO3QGSFtjLoKB-home_default.jpg",
  },
];

const parent = document.getElementById("parent")

products.forEach( item =>{
console.log(item.name);
const div = document.createElement("div");
div.innerHTML = `
<div class="card bg-base-100 w-96 shadow-sm">
  <figure>
    <img
      src="${item.img}"
      alt="Shoes" />
  </figure>
  <div class="card-body">
    <h2 class="card-title">${item.name}</h2>
    <p>${item.desc}</p>
    <div class="card-actions justify-end">
    <p>${item.price}$</p>
      <button class="btn btn-primary">Buy Now</button>
    </div>
  </div>
</div>

`
parent.append(div)


const parent_1 = document.getElementsByClassName("parent_1")
parent_1.innerHTML = `
<div id ="parent" class="w-96 flex-wrap gap-10 flex justify-center items-center">



</div>


`



})



