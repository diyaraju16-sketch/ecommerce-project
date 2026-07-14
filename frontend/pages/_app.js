import '../styles/globals.css';
import { AuthProvider } from '../context/AuthContext';
import { Toaster } from 'react-hot-toast';
import Navbar from '../components/Navbar';

export default function App({ Component, pageProps }) {
  return (
    <AuthProvider>
      <Navbar />
      <Toaster position="top-right" />
      <Component {...pageProps} />
    </AuthProvider>
  );
}
