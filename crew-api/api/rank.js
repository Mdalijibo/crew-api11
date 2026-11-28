const axios = require('axios');

module.exports = async (req, res) => {
    // CORS সেট করা যাতে আপনার GitHub Pages থেকে কল করা যায়
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    const { username } = req.query;

    if (!username) {
        return res.status(400).json({ error: 'Username is required' });
    }

    try {
        // Sorsa API-এর সঠিক এন্ডপয়েন্ট ও হেডার
        const SORSA_API_KEY = process.env.SORSA_API_KEY; 
        const response = await axios.get(`https://api.sorsa.io/v3/info?username=${username}`, {
            headers: {
                'ApiKey': SORSA_API_KEY, // Sorsa-তে হেডারের নাম 'ApiKey'
                'Content-Type': 'application/json'
            }
        });

        res.status(200).json(response.data);

    } catch (error) {
        console.error("Sorsa API Error:", error.response ? error.response.data : error.message);
        res.status(500).json({ error: 'Failed to fetch data from Sorsa API' });
    }
};