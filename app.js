import express from 'express';

const app = express();
const PORT = 5000;

app.get("/", (req, res) => {
    res.send("App running successfully");
});

app.listen(PORT, (err) => {
    if(err){
        throw err;
    }

    console.log(`App running on port ${PORT}`);
});

