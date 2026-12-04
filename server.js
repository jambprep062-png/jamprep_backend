const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req,res)=>res.json({message:'JAMPrep Backend Running'}));
app.get('/api/health', (req,res)=>res.json({status:'ok'}));

const questions = {
  english: [
    {id:1, q:"Choose the word nearest in meaning to BOLD", options:["Fearful","Brave","Shy","Weak"], answer:1},
    {id:2, q:"Choose the opposite of ANCIENT", options:["Old","Modern","Past","Rare"], answer:1},
    {id:3, q:"She ___ to school every day.", options:["go","goes","going","gone"], answer:1},
    {id:4, q:"The plural of 'child' is?", options:["Childs","Childrens","Children","Childes"], answer:2},
    {id:5, q:"Choose the correctly spelt word", options:["Occurence","Occurrence","Ocurrence","Occurrance"], answer:1}
  ],
  maths: [
    {id:1, q:"What is 15 + 27?", options:["32","42","52","41"], answer:1},
    {id:2, q:"What is 12 x 8?", options:["86","96","106","88"], answer:1},
    {id:3, q:"Simplify: 2x + 3x", options:["5x","6x","5x2","x"], answer:0},
    {id:4, q:"What is 50% of 200?", options:["50","100","150","200"], answer:1},
    {id:5, q:"What is the square root of 144?", options:["11","12","14","16"], answer:1}
  ],
  physics: [
    {id:1, q:"Unit of force is?", options:["Joule","Newton","Watt","Volt"], answer:1},
    {id:2, q:"Speed = ?", options:["Distance/Time","Time/Distance","Mass x Acc","Force x Time"], answer:0},
    {id:3, q:"Which is a vector quantity?", options:["Speed","Distance","Velocity","Mass"], answer:2}
  ],
  chemistry: [
    {id:1, q:"Chemical symbol for water is?", options:["CO2","H2O","O2","NaCl"], answer:1},
    {id:2, q:"Atomic number of Carbon?", options:["4","6","8","12"], answer:1},
    {id:3, q:"pH of neutral solution is?", options:["0","7","14","1"], answer:1}
  ],
  biology: [
    {id:1, q:"Powerhouse of the cell is?", options:["Nucleus","Mitochondria","Ribosome","Golgi"], answer:1},
    {id:2, q:"Photosynthesis occurs in?", options:["Root","Leaf","Stem","Flower"], answer:1},
    {id:3, q:"Human blood group universal donor is?", options:["AB+","O-","A+","B-"], answer:1}
  ],
  economics: [
    {id:1, q:"Demand increases when price?", options:["Increases","Decreases","Stays same","Doubles"], answer:1},
    {id:2, q:"What is scarcity?", options:["Unlimited resources","Limited resources vs wants","Too much money","No demand"], answer:1}
  ],
  government: [
    {id:1, q:"Nigeria became independent in?", options:["1960","1963","1970","1959"], answer:0},
    {id:2, q:"Democracy means?", options:["Rule by few","Rule by people","Rule by king","Rule by army"], answer:1}
  ],
  crs: [
    {id:1, q:"First book of the Bible is?", options:["Exodus","Genesis","Matthew","Psalms"], answer:1},
    {id:2, q:"Jesus was born in?", options:["Nazareth","Bethlehem","Jerusalem","Egypt"], answer:1}
  ]
};

app.get('/api/questions/:subject', (req,res)=>{
  const s = req.params.subject.toLowerCase();
  res.json(questions[s] || []);
});
app.get('/api/subjects', (req,res)=>res.json(Object.keys(questions)));

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=>console.log('Running on '+PORT));
