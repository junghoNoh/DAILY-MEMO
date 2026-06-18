import { Outlet } from 'react-router-dom';
import Sidebar from '../sidebar/Sidebar';
import styles from './AppLayout.module.css';

export default function AppLayout() {
  return (
    <div className={styles.layout}>
      <Sidebar />
      <main className={styles.detail}>
        <Outlet />
      </main>
    </div>
  );
}
