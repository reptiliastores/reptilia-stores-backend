
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

require('dotenv').config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

const DATA_PATH = path.join(__dirname, "data.json");
function loadData() {
    return JSON.parse(fs.readFileSync(DATA_PATH));
}
function saveData(data) {
    fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
}

app.post('/signup', (req, res) => {
    const { username, password, inviteCode } = req.body;
    const data = loadData();

    if (data.users.find(u => u.username === username)) {
        return res.status(400).json({ error: "User exists" });
    }

    let role = "user";
    if (inviteCode && inviteCode === process.env.ADMIN_INVITE_CODE) role = "admin";

    data.users.push({ username, password, role });
    saveData(data);

    res.json({ success: true, role });
});

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    const data = loadData();
    const user = data.users.find(u => u.username === username && u.password === password);
    if (!user) return res.status(400).json({ error: "Invalid credentials" });
    res.json({ success: true, role: user.role });
});

app.get('/products', (req, res) => {
    const data = loadData();
    res.json(data.products);
});

app.post('/products', (req, res) => {
    const { name, price, category, image } = req.body;
    const data = loadData();
    const id = Date.now();
    data.products.push({ id, name, price, category, image });
    saveData(data);
    res.json({ success: true });
});

app.delete('/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const data = loadData();
    data.products = data.products.filter(p => p.id !== id);
    saveData(data);
    res.json({ success: true });
});

// Stripe placeholder route
app.post('/create-checkout-session', (req, res) => {
    res.json({ url: "https://example.com/stripe-session" });
});

// PayPal placeholder route
app.post('/create-paypal-order', (req, res) => {
    res.json({ orderID: "PAYPAL_ORDER_ID_DEMO" });
});

app.listen(4242, () => console.log("Backend running on port 4242"));
