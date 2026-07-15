const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// بيانات المنتجات الحقيقية بتاعتك
const products = [
    { id: 1, name: "Laptop HP Pro", price: 799, image: "images/laptop.jpg" },
    { id: 2, name: "Wireless Mouse", price: 25, image: "images/mouse.jpg" },
    { id: 3, name: "Mechanical Keyboard", price: 89, image: "images/keyboard.jpg" },
    { id: 4, name: "Gaming Headset", price: 59, image: "images/headset.jpg" },
    { id: 5, name: "Full HD Monitor", price: 189, image: "images/monitor.jpg" },
    { id: 6, name: "USB-C Hub adapter", price: 35, image: "images/hub.jpg" }
];

// الـ API اللي هيرجع المنتجات للـ Frontend
app.get('/api/products', (req, res) => {
    res.json(products);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});