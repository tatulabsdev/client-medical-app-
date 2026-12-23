import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { Question } from '../data/mock';
import { store } from '../utils/storage';

/* ----------------------------- types ----------------------------- */
export type BookmarkType = 'important' | 'revise' | 'doubt';
export type Bookmark = { qid: string; type: BookmarkType; subjectName: string; categoryName: string; title: string; code: string; at: number };

export type Reminder = {
  id: string;
  kind: 'time' | 'duration';
  label: string;
  hour: number; // for 'time'
  minute: number;
  days: number[]; // 0=Sun..6=Sat
  durationMin: number; // for 'duration'
  enabled: boolean;
};

export type Reply = { id: string; author: string; body: string; time: string };
export type PostTag = 'doubt' | 'viva' | 'tip';
export type Post = {
  id: string;
  author: string;
  batch: string;
  tag: PostTag;
  time: string;
  body: string;
  image?: string | null;
  likes: number;
  liked: boolean;
  reposts: number;
  reposted: boolean;
  saved: boolean;
  replies: Reply[];
  reports: number;
  reportedByMe: boolean;
  mine?: boolean;
};

const SEED: Post[] = [
  { id: 'p1', author: 'Priya Sharma', batch: 'Third year', tag: 'doubt', time: '2h', body: 'How do you tell S1 and S2 apart in mitral stenosis during a practical viva? My examiner kept asking about the timing of the opening snap.', likes: 34, liked: false, reposts: 6, reposted: false, saved: false, reports: 0, reportedByMe: false,
    replies: [{ id: 'r1', author: 'Dr. Kavya', body: 'Time it against the carotid pulse. S1 comes just before it, the opening snap follows S2 closely.', time: '1h' }] },
  { id: 'p2', author: 'Rahul Verma', batch: 'Second year', tag: 'tip', time: '5h', body: 'My gross-specimen format for cirrhosis: one labelled diagram plus four bullet points. It works every time.', likes: 28, liked: false, reposts: 11, reposted: false, saved: false, reports: 0, reportedByMe: false, replies: [] },
  { id: 'p3', author: 'Ananya Iyer', batch: 'First year', tag: 'viva', time: '1d', body: 'Viva tip for bones: always say side, view and two muscle attachments before the features. Examiners relax when you start with structure.', likes: 51, liked: false, reposts: 19, reposted: false, saved: false, reports: 0, reportedByMe: false,
    replies: [{ id: 'r2', author: 'Meera N', body: 'This helped in my internal exam, thank you.', time: '20h' }, { id: 'r3', author: 'Sanjay K', body: 'Do the same for the scapula.', time: '18h' }] },
  { id: 'p4', author: 'Karthik R', batch: 'Final year', tag: 'doubt', time: '1d', body: 'Which instruments come up most in the General Surgery OSPE? Making a list for revision week.', likes: 17, liked: false, reposts: 4, reposted: false, saved: false, reports: 0, reportedByMe: false, replies: [] },
];

type DataCtx = {
  // progress
  progress: Record<string, 'started' | 'completed'>;
  markStarted: (qid: string) => void;
  toggleCompleted: (qid: string) => void;
  // bookmarks
  bookmarks: Bookmark[];
  bookmarkOf: (qid: string) => BookmarkType | null;
  setBookmark: (q: Question, type: BookmarkType | null) => void;
  clearBookmarks: (filter?: { subjectName?: string; categoryName?: string; type?: BookmarkType }) => void;
  // reminders
  reminders: Reminder[];
  addReminder: (r: Omit<Reminder, 'id'>) => void;
  deleteReminder: (id: string) => void;
  toggleReminder: (id: string) => void;
  // exam
  examDate: string | null;
  setExamDate: (iso: string | null) => void;
  // community
  posts: Post[];
  mutedAuthors: string[];
  addPost: (p: { body: string; tag: PostTag; image?: string | null }) => { ok: boolean; error?: string };
  addReply: (postId: string, body: string) => void;
  toggleLike: (id: string) => void;
  toggleRepost: (id: string) => void;
  toggleSave: (id: string) => void;
  reportPost: (id: string) => void;
  mutePostAuthor: (author: string) => void;
  deletePost: (id: string) => void;
};

const Ctx = createContext<DataCtx>(null as unknown as DataCtx);

function load<T>(key: string, fallback: T): T {
  try { const v = store.get(key); return v ? (JSON.parse(v) as T) : fallback; } catch { return fallback; }
}
const save = (key: string, v: unknown) => store.set(key, JSON.stringify(v));
const uid = () => Math.random().toString(36).slice(2, 9);

const DEFAULT_REMINDERS: Reminder[] = [
  { id: 'd1', kind: 'time', label: 'Morning spotter revision', hour: 7, minute: 30, days: [1, 2, 3, 4, 5, 6], durationMin: 0, enabled: true },
  { id: 'd2', kind: 'duration', label: 'Break after a study block', hour: 0, minute: 0, days: [], durationMin: 45, enabled: true },
];

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<Record<string, 'started' | 'completed'>>(() => load('mbbs.prog', {}));
  const [bookmarks, setBookmarks] = useState<Bookmark[]>(() => load('mbbs.bm', []));
  const [reminders, setReminders] = useState<Reminder[]>(() => load('mbbs.rem', DEFAULT_REMINDERS));
  const [examDate, setExam] = useState<string | null>(() => load('mbbs.exam', null));
  const [posts, setPosts] = useState<Post[]>(SEED);
  const [muted, setMuted] = useState<string[]>([]);
  const [postLog, setPostLog] = useState<number[]>([]);

  const upd = <T,>(setter: React.Dispatch<React.SetStateAction<T>>, key: string) => (fn: (v: T) => T) =>
    setter((v) => { const n = fn(v); save(key, n); return n; });
  const updProgress = upd(setProgress, 'mbbs.prog');
  const updBm = upd(setBookmarks, 'mbbs.bm');
  const updRem = upd(setReminders, 'mbbs.rem');

  const patchPost = useCallback((id: string, fn: (p: Post) => Post) => setPosts((l) => l.map((p) => (p.id === id ? fn(p) : p))), []);

  const value = useMemo<DataCtx>(() => ({
    progress,
    markStarted: (qid) => updProgress((p) => (p[qid] ? p : { ...p, [qid]: 'started' })),
    toggleCompleted: (qid) => updProgress((p) => ({ ...p, [qid]: p[qid] === 'completed' ? 'started' : 'completed' })),

    bookmarks,
    bookmarkOf: (qid) => bookmarks.find((b) => b.qid === qid)?.type ?? null,
    setBookmark: (q, type) =>
      updBm((l) => {
        const rest = l.filter((b) => b.qid !== q.id);
        return type ? [{ qid: q.id, type, subjectName: q.subjectName, categoryName: q.categoryName, title: q.diagramName, code: q.code, at: Date.now() }, ...rest] : rest;
      }),
    clearBookmarks: (f) =>
      updBm((l) => (!f ? [] : l.filter((b) => !((!f.subjectName || b.subjectName === f.subjectName) && (!f.categoryName || b.categoryName === f.categoryName) && (!f.type || b.type === f.type))))),

    reminders,
    addReminder: (r) => updRem((l) => [{ ...r, id: uid() }, ...l]),
    deleteReminder: (id) => updRem((l) => l.filter((r) => r.id !== id)),
    toggleReminder: (id) => updRem((l) => l.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))),

    examDate,
    setExamDate: (iso) => { setExam(iso); save('mbbs.exam', iso); },

    posts,
    mutedAuthors: muted,
    addPost: ({ body, tag, image }) => {
      const text = body.trim();
      if (text.length < 8 && !image) return { ok: false, error: 'Write a little more so others can help.' };
      if (/(https?:\/\/|www\.|t\.me|wa\.me|\b\d{10}\b)/i.test(text)) return { ok: false, error: 'Links and phone numbers are not allowed in the community.' };
      const now = Date.now();
      const recent = postLog.filter((t) => now - t < 10 * 60 * 1000);
      if (recent.length >= 3) return { ok: false, error: 'You are posting too fast. Please wait a few minutes.' };
      setPostLog([...recent, now]);
      setPosts((l) => [{ id: uid(), author: 'You', batch: 'Student', tag, time: 'now', body: text, image: image ?? null, likes: 0, liked: false, reposts: 0, reposted: false, saved: false, reports: 0, reportedByMe: false, replies: [], mine: true }, ...l]);
      return { ok: true };
    },
    addReply: (postId, body) => patchPost(postId, (p) => ({ ...p, replies: [...p.replies, { id: uid(), author: 'You', body: body.trim(), time: 'now' }] })),
    toggleLike: (id) => patchPost(id, (p) => ({ ...p, liked: !p.liked, likes: p.likes + (p.liked ? -1 : 1) })),
    toggleRepost: (id) => patchPost(id, (p) => ({ ...p, reposted: !p.reposted, reposts: p.reposts + (p.reposted ? -1 : 1) })),
    toggleSave: (id) => patchPost(id, (p) => ({ ...p, saved: !p.saved })),
    reportPost: (id) => patchPost(id, (p) => (p.reportedByMe ? p : { ...p, reports: p.reports + 1, reportedByMe: true })),
    mutePostAuthor: (a) => setMuted((m) => (m.includes(a) ? m : [...m, a])),
    deletePost: (id) => setPosts((l) => l.filter((p) => p.id !== id)),
  }), [progress, bookmarks, reminders, examDate, posts, muted, postLog, patchPost]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useData = () => useContext(Ctx);
