import { Router } from 'express';
import { db } from './services/DbService';

const router = Router();

router.get('/topics', (req, res) => {
  res.json(db.getTopics());
});

router.get('/topics/:id', (req, res) => {
  const t = db.getTopic(req.params.id);
  if (!t) return res.status(404).json({ error: 'Not found' });
  res.json(t);
});

router.get('/users/random', (req, res) => {
  res.json(db.getOrCreateRandomUser());
});

router.get('/users/:id/grades', (req, res) => {
  res.json(db.getAttemptsByUser(req.params.id));
});

router.get('/users/:id/grade-global', (req, res) => {
  res.json({ grade: db.calculateGlobalGrade(req.params.id) });
});

router.post('/attempts', (req, res) => {
  const { userId, topicId, score } = req.body || {};
  if (!topicId || typeof score !== 'number') {
    return res.status(400).json({ error: 'topicId and numeric score required' });
  }
  const user = userId ? db.getUser(userId) || db.getOrCreateRandomUser() : db.getOrCreateRandomUser();
  const attempt = db.addAttempt({ userId: user.id, topicId, score });
  const grade = db.calculateGlobalGrade(user.id);
  res.json({ attempt, grade, user });
});

export { router };
