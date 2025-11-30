import React from 'react';
import { Toaster } from 'react-hot-toast';

import { Layout } from '../components';
import '../styles/globals.css';
import { StateContext } from '../context/StateContext';
import { AuthProvider } from '../utils/authContext'; // ✅ import AuthProvider

function MyApp({ Component, pageProps }) {
  return (
    <AuthProvider> {/* Wrap entire app with AuthProvider */}
      <StateContext>
        <Layout>
          <Toaster />
          <Component {...pageProps} />
        </Layout>
      </StateContext>
    </AuthProvider>
  );
}

export default MyApp;
