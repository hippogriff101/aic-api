const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;
const quotes = require('./data.json');
const path = require('path');

app.use(express.static(path.join(__dirname, 'public')));
app.use(cors());

// The Big Stuff (like routes stuff /something)
app.get('/quotes', (req, res) => {
  res.json(quotes);
});

app.get('/quotes/featured', (req, res) => {
  res.json(quotes.filter(quote => quote.featured));
});

app.get('/quotes/random', (req, res) => {
  const index = Math.floor(Math.random() * quotes.length);
  res.json(quotes[index]);
});

app.get('/characters', (req, res) => {
  const name = quotes.map(quote => quote.character);
  res.json(Array.from(new Set(name)));
});

app.get('/themes', (req, res) => {
  const theme = quotes.map(quote => quote.themes).flat();
  res.json(Array.from(new Set(theme)));
});

app.get('/version', (req, res) => {
  var pjson = require('./package.json');
  res.json(pjson.version);
});

app.get('/version', (req, res) => {
  var pjson = require('./package.json');
  res.json(pjson.version);
});

app.get('/commit', (req, res) => {
  const hash = process.env.VERCEL_GIT_COMMIT_SHA || 'dev';
  res.json(hash.slice(0, 7));
});

app.get('/about', (req, res) => {
  const description = "The best way to get all the quotes needed for Paper 2 of the AQA GCSE English Literature exam!";
  res.json(description);
});

app.get('/help', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/openapi.yaml'));
});

// you actualy search / filters smthin 
app.get('/quotes/:name', (req, res) => {
  const results = quotes.filter(quote => quote.character === req.params.name.toLowerCase());
  if (results.length === 0) {
    return res.status(404).json({ error: "This character doesn't exist or doesn't have any quotes!" });
  }
  res.json(results);
});

app.get('/quotes/featured/:name', (req, res) => {
  const name = req.params.name.toLowerCase();
  const characterQuotes = quotes.filter(quote => quote.character === name);
  if (characterQuotes.length === 0) {
    return res.status(404).json({ error: "This character doesn't exist!" });
  }
  const results = characterQuotes.filter(quote => quote.featured);
  if (results.length === 0) {
    return res.status(404).json({ error: "No featured quotes for this character!" });
  }
  res.json(results);
});

app.get('/quotes/id/:id', (req, res) => {
  const results = quotes.filter(quote => quote.id === Number(req.params.id));
  if (results.length === 0) {
    return res.status(404).json({ error: "This quote doesn't exist!" });
  }
  res.json(results);
});

app.get('/quotes/random/:name', (req, res) => {
  const name = req.params.name.toLowerCase();
  const characterQuotes = quotes.filter(quote => quote.character === name);
  if (characterQuotes.length === 0) {
    return res.status(404).json({ error: "This character doesn't exist!" });
  }
  const index = Math.floor(Math.random() * characterQuotes.length);
  res.json(characterQuotes[index]);
});

app.get('/quotes/theme/:theme', (req, res) => {
  const results = quotes.filter(quote => quote.themes.includes(req.params.theme.toLowerCase()));
  if (results.length === 0) {
    return res.status(404).json({ error: "This theme doesn't exist!" });
  }
  res.json(results)
});

app.get('/quotes/act/:act', (req, res) => {
  const results = quotes.filter(quote => quote.act === Number(req.params.act));
  if (results.length === 0) {
    return res.status(404).json({ error: "This act doesn't exist!" });
  }
  res.json(results);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});