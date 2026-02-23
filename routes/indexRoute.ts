import express from "express";
const router = express.Router();
import { ensureAuthenticated, ensureAdmin } from "../middleware/checkAuth";
import { SessionData } from 'express-session';
import { PassportSessionData } from '../interfaces';

router.get("/", (req, res) => {
  res.send("welcome");
});

router.get("/dashboard", ensureAuthenticated, (req, res) => {
  res.render("dashboard", {
    user: req.user,
  });
});

// GET /admin
router.get('/admin', ensureAuthenticated, ensureAdmin, (req, res) => {
  req.sessionStore.all!((err, sessions) => {
    if (err) return res.status(500).send('Could not load sessions');

    const sessionList = Object.entries(sessions as Record<string, SessionData & PassportSessionData>).map(
      ([sid, data]) => ({
        sid,
        userId: data.passport?.user ?? 'unknown',
      })
    );

    res.render('admin', { sessionList });
  });
});

// POST /admin/revoke
router.post('/admin/revoke', ensureAuthenticated, ensureAdmin, (req, res) => {
  const { sid } = req.body as { sid: string };
  req.sessionStore.destroy(sid, (err) => {
    if (err) console.error('Failed to revoke session:', err);
    res.redirect('/admin');
  });
});

export default router;
