const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const port = 3000;


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(express.static(path.join(__dirname, 'public')));


app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


app.post('/req-data', (req, res) => {
    console.log("Получено от клиента:", req.body);



    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).send("No data received");
    }

    const line = JSON.stringify(req.body) + "\n";

    fs.appendFile("data.txt", line, (err) => {
        if (err) {
            console.error("Ошибка записи:", err);
            return res.status(500).send("User not added");
        }


        res.status(201).send(`
            <!DOCTYPE html>
            <html lang="ru">
            <head>
                <meta charset="UTF-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <title>Thanks for registering</title>
                <style>
                    body {
                        margin: 0;
                        padding: 0;
                        height: 100vh;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        background-color: #222;
                        font-family: Arial, sans-serif;
                    }
                    .message {
                        font-size: 2.5rem; 
                        color: #fff;
                        text-align: center;
                        font-weight: bold;
                    }
                </style>
            </head>
            <body>
                <div class="message">Thanks for registering!</div>
            </body>
            </html>
        `);
    });
});


app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});