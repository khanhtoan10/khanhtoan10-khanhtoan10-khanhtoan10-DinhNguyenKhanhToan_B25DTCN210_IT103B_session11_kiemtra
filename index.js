const products = [
    {id: "P01", name: "Laptop Macboook Pro M3", price: 2000, catelogy: "Laptop", inStock:true },
    {id: "P02", name: "chuột không dây logitech", price: 45, catelogy: "phụ kiện", inStock:true },
    {id: "P03", name: "bàn phím cơ keychron", price: 95, catelogy: "phụ kiện", inStock:false },
    {id: "P04", name: "màn hình dell utrasharp", price: 450, catelogy: "màn hình", inStock:true },
    {id: "P05", name: "tai nghe sony WH-1000XM5", price: 350, catelogy: "phụ kiện", inStock:true },
]

const availableSorted = products
    .filter(product => product.inStock)
    .sort((a, b) => b.price - a.price);

console.log("Danh sách ưu tiên (còn hàng, giá giảm dần):");
console.log(availableSorted);

const accessoryNames = products
    .filter(product => product.category === "Phụ kiện")
    .map(product => product.name);

console.log("Danh sách tên phụ kiện:");
console.log(accessoryNames);
