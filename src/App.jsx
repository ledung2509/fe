import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import LessonPage from './pages/LessonPage.jsx';
import NotesPage from './pages/NotesPage.jsx';
import { pages } from './data/pages.js';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {pages.map((p) => (
          <Route
            key={p.slug}
            path={p.path}
            element={p.slug.startsWith('09') ? <NotesPage page={p} /> : <LessonPage page={p} />}
          />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
