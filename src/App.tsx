import { Routes, Route } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import EmptyState from './components/common/EmptyState';
import MemoCreatePage from './pages/MemoCreatePage';
import MemoEditPage from './pages/MemoEditPage';

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<EmptyState />} />
        <Route path="memo/new" element={<MemoCreatePage />} />
        <Route path="memo/:id" element={<MemoEditPage />} />
      </Route>
    </Routes>
  );
}
