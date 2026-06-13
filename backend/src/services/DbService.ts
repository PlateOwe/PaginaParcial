import fs from 'fs';
import path from 'path';

export interface User {
  id: string;
  name?: string;
  createdAt: string;
}

export interface Topic {
  id: string;
  title: string;
  content: string;
  maxScore: number;
}

export interface Attempt {
  id: string;
  userId: string;
  topicId: string;
  score: number;
  maxScore: number;
  timestamp: string;
}

export class DbService {
  private filePath: string;
  private data: { users: User[]; topics: Topic[]; attempts: Attempt[] };

  constructor(filePath?: string) {
    this.filePath = filePath || path.resolve(__dirname, '..', 'data', 'db.json');
    this.load();
  }

  private load() {
    const dir = path.dirname(this.filePath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    if (fs.existsSync(this.filePath)) {
      try {
        const raw = fs.readFileSync(this.filePath, 'utf-8');
        this.data = JSON.parse(raw);
      } catch (e) {
        this.data = { users: [], topics: [], attempts: [] };
        this.save();
      }
    } else {
      this.data = { users: [], topics: [], attempts: [] };
      this.seed();
      this.save();
    }
  }

  private save() {
    fs.writeFileSync(this.filePath, JSON.stringify(this.data, null, 2), 'utf-8');
  }

  private seed() {
    this.data.topics = [
      {
        id: 't1',
        title: 'Introducción a POO',
        content:
          'Fundamentos de Programación Orientada a Objetos: clases, objetos, encapsulación, herencia y polimorfismo.',
        maxScore: 100
      },
      {
        id: 't2',
        title: 'Arquitectura MVC',
        content: 'Modelo-Vista-Controlador: separación de responsabilidades y flujo de datos en aplicaciones.',
        maxScore: 100
      },
      {
        id: 't3',
        title: 'Node + TypeScript',
        content: 'Buenas prácticas al desarrollar APIs con Node y TypeScript: tipado, modularidad y testing.',
        maxScore: 100
      }
    ];
  }

  private id(prefix = 'id') {
    return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 9000 + 1000)}`;
  }

  getTopics(): Topic[] {
    return this.data.topics;
  }

  getTopic(id: string): Topic | undefined {
    return this.data.topics.find((t) => t.id === id);
  }

  getUsers(): User[] {
    return this.data.users;
  }

  getUser(id: string): User | undefined {
    return this.data.users.find((u) => u.id === id);
  }

  getOrCreateRandomUser(): User {
    if (this.data.users.length > 0) return this.data.users[0];
    const user: User = { id: this.id('u'), name: 'Usuario Random', createdAt: new Date().toISOString() };
    this.data.users.push(user);
    this.save();
    return user;
  }

  addAttempt(opts: { userId: string; topicId: string; score: number; maxScore?: number }) {
    const topic = this.getTopic(opts.topicId);
    const maxScore = opts.maxScore ?? (topic ? topic.maxScore : 100);
    const attempt: Attempt = {
      id: this.id('a'),
      userId: opts.userId,
      topicId: opts.topicId,
      score: Number(opts.score),
      maxScore,
      timestamp: new Date().toISOString()
    };
    this.data.attempts.push(attempt);
    this.save();
    return attempt;
  }

  getAttemptsByUser(userId: string) {
    return this.data.attempts.filter((a) => a.userId === userId);
  }

  calculateGlobalGrade(userId: string) {
    const attempts = this.getAttemptsByUser(userId);
    if (!attempts || attempts.length === 0) return 0;
    const totalScore = attempts.reduce((s, a) => s + a.score, 0);
    const totalMax = attempts.reduce((s, a) => s + a.maxScore, 0);
    const percent = totalMax === 0 ? 0 : (totalScore / totalMax) * 100;
    return Math.round(percent * 100) / 100;
  }
}

export const db = new DbService();
