const Question = require('../models/Question');
const User = require('../models/User');

exports.getQuestions = async (req, res) => {
  try {
    const { q, difficulty, tag } = req.query;
    const filter = {};
    if (difficulty) filter.difficulty = difficulty;
    if (tag) filter.tags = tag;
    if (q) filter.$text = { $search: q };

    let questions = await Question.find(filter).lean();
    const user = req.user;
    if (!user || !user.premium) {
      questions = questions.map(qq => (qq.premium ? { qid: qq.qid, title: "Premium question. Buy access to view.", premium: true } : qq));
    }
    res.json({ questions });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.updateProgress = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { questionId, status } = req.body;
    if (!questionId || !status) return res.status(400).json({ message: 'Bad request' });
    const user = await User.findById(userId);
    user.progress = user.progress.filter(p => p.questionId !== questionId);
    user.progress.push({ questionId, status });
    await user.save();
    res.json({ progress: user.progress });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.seedQuestions = async (req, res) => {
  try {
    const questions = require('../seed/questionsSeed.json');
    await Question.deleteMany({});
    await Question.insertMany(questions);
    res.json({ ok: true, count: questions.length });
  } catch (err) {
    console.error(err);
    res.status(500).send('Seed error');
  }
};
