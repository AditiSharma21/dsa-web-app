// run `node seed.js` from backend folder (npm run seed)
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Question = require('./models/Question');
const questions = require('./seed/questionsSeed.json');

const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/dsa_app';

(async function() {
  try {
    await connectDB(mongoURI);
    await Question.deleteMany({});
    await Question.insertMany(questions);
    console.log('Seeded questions:', questions.length);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
