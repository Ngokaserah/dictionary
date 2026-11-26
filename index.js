const { log } = require('console');
const express =require('express');
const app = express();
const port =8080;

const path = require('path');

app.use('/static', express.static(path.join(__dirname, 'public')))

app.get('/',(req, res)=>{
    res.sendFile(path.join(__dirname, 'public', 'index.html'))
});

app.get('/search/:word', async (req, res)=>{
    const wordDict = req.params.word;
    //console.log(wordDict);
    try {
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${wordDict}`);
        const data = await response.json();
        res.json(data);
        //console.log(data);
        
    } catch (error) {
        console.error(error.message);
    }
})





app.listen(port,()=>{
    console.log(`server running on port ${port}`)
});