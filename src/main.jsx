import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import './index.css'
import { store } from './app/store.js'
import App from './App.jsx'
import AppErrorBoundary from './components/AppErrorBoundary.jsx'
import StartupError from './components/StartupError.jsx'
import { reloadPage } from './services/navigation.js'

async function enableMocking() {
  const { worker } = await import('./mocks/browser')
  return worker.start({
    serviceWorker: {
      url: `${import.meta.env.BASE_URL}mockServiceWorker.js`,
    },
  })
}

const rootElement = document.getElementById('root')

enableMocking()
  .then(() => {
    createRoot(rootElement).render(
      <StrictMode>
        <Provider store={store}>
          <AppErrorBoundary>
            <App />
          </AppErrorBoundary>
        </Provider>
      </StrictMode>,
    )
  })
  .catch((error) => {
    console.error('No se pudo iniciar el mock de MSW:', error)
    createRoot(rootElement).render(
      <StartupError
        message="El servicio de datos local no está disponible. Recarga la página para intentarlo nuevamente."
        onRetry={reloadPage}
      />,
    )
  })
