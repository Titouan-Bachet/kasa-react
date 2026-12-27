import { BrowserRouter, Routes, Route } from 'react-router'
import Home from "../pages/Home";
import About from "../pages/About";
import Housing from "../pages/Housing";
import ErrorPage from "../pages/ErrorPage";
import Header from '../components/Header';
import Footer from '../components/Footer';

const Router = () => {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/housing/:id" element={<Housing />} />
        <Route path="*" element={<ErrorPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default Router