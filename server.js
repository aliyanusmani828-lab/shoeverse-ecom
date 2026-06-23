const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Local Database (Array in Memory) - Internet ki zaroorat nahi hai!
let shoes = [
    { id: 1, name: "Nike Air Max Red", price: 120, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=500" },
    { id: 2, name: "Adidas UltraBoost Black", price: 140, image: "https://images.unsplash.com/photo-1587563871167-1ee9c131fdfb?q=80&w=500" },
    { id: 3, name: "Puma Classic Suede", price: 85, image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=500" },
    { id: 4, name: "Jordan Retro High", price: 180, image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=500" }
];

// 1. GET API: Shoes ka data frontend ko bhejne ke liye
app.get('/api/shoes', (req, res) => {
    res.json(shoes);
});

// 2. POST API: Naya shoe website par add karne ke liye (Admin Panel Feature)
app.post('/api/shoes', (req, res) => {
    const newShoe = {
        id: shoes.length + 1,
        name: req.body.name,
        price: Number(req.body.price),
        image: req.body.image || "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=500"
    };
// 3. DELETE API: Shoe ko remove karne ke liye (Admin Feature)
app.delete('/api/shoes/:id', (req, res) => {
    const shoeId = Number(req.params.id);
    // Us shoe ko chhor kar baaki saare shoes rakhna
    shoes = shoes.filter(shoe => shoe.id !== shoeId);
    res.json({ message: "Shoe website se remove ho gaya!" });
});
    shoes.push(newShoe); // Local array mein add ho jayega
    res.status(201).json({ message: "Naya shoe successfully add ho gaya!", shoe: newShoe });
});

// Kisi bhi hosting platform ka dynamic port uthane ke liye (Ya local par 5000)
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});