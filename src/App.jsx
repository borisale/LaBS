import './App.css';
import Header from './components/header.jsx';
import Footer from './components/footer.jsx';
import { Outlet, ScrollRestoration } from "react-router-dom";

function App() {
  return (
    <>
      <Header />
      <ScrollRestoration />
      <Outlet />
      <Footer />
    </>
  );
}

export default App
