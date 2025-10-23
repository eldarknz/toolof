import { AdminProvider } from '@/components/admin/AdminContext';
import { ToastContainer } from '@/components/toast-container/ToastContainer';
import '@/styles/globals.scss';

export default function App({ Component, pageProps }) {
  return (
    <AdminProvider>
      <Component {...pageProps} />
      <ToastContainer />
    </AdminProvider>
  );
}
