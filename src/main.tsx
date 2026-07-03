import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import ThemeProvider from './providers/ThemeProvider.tsx';
import AppToaster from './components/AppToaster.tsx';
import { Provider } from 'react-redux';
import store from './store.ts';
import TanStackProvider from './providers/TanstackProvider.tsx';
import AuthInitializer from './providers/AuthInitializer.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <TanStackProvider>
        <ThemeProvider>
          <AppToaster />
          <AuthInitializer>
            <App />
          </AuthInitializer>
        </ThemeProvider>
      </TanStackProvider>
    </Provider>
  </StrictMode>,
);
