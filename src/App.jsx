import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { PrimeReactProvider } from 'primereact/api';
import { store, persistor } from './app/store'; 
import ComplaintForm from './pages/ComplaintForm';
import SuccessPage from './pages/SuccessPage';
import ComplaintsDashboard from './pages/ComplaintsDashboard';
import 'primereact/resources/themes/saga-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import 'primeflex/primeflex.css';
import './styles/global.css';
import './styles/theme.css';

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <PrimeReactProvider>
          <Router>
            <div className="App">
              <Routes>
                <Route path="/" element={<ComplaintForm />} />
                <Route path="/success" element={<SuccessPage />} />
                <Route path="/dashboard" element={<ComplaintsDashboard />} />
              </Routes>
            </div>
          </Router>
        </PrimeReactProvider>
      </PersistGate>
    </Provider>
  );
}

export default App;