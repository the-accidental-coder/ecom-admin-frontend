import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="products" element={<div className="text-2xl font-bold dark:text-white">Products Page (Coming Soon)</div>} />
          <Route path="orders" element={<div className="text-2xl font-bold dark:text-white">Orders Page (Coming Soon)</div>} />
          <Route path="customers" element={<div className="text-2xl font-bold dark:text-white">Customers Page (Coming Soon)</div>} />
          <Route path="categories" element={<div className="text-2xl font-bold dark:text-white">Categories Page (Coming Soon)</div>} />
          <Route path="settings" element={<div className="text-2xl font-bold dark:text-white">Settings Page (Coming Soon)</div>} />
        </Route>
      </Routes>
    </BrowserRouter >
  );
}

export default App;
