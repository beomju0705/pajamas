import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import MovieDetail from "./pages/MovieDetail";
import Womans from "./pages/Womans";
import Woman from "./components/Woman";
import NotFound from "./pages/NotFound";
import Tv from "./pages/Tv";
import Login from "./components/Login";
import Register from "./pages/Register";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import CategoryPage from "./pages/CategoryPage";
import CustomService from "./pages/CustomerSevice";
import Man from "./components/Man";

function App() {
    return (
        <div className="root-wrap">
            <BrowserRouter>
                <Header />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/man" element={<CategoryPage category="man" title="Man" />} />
                    <Route path="/woman" element={<CategoryPage category="woman" title="Woman" />} />
                    <Route path="/kids" element={<CategoryPage category="kids" title="Kids" />} />
                    <Route path="/couple" element={<CategoryPage category="couple" title="Couple" />} />
                    <Route path='/login' element={<Login />} />
                    <Route path='/register' element={<Register />} />
                    <Route path="/product/:id" element={<ProductDetail />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/movie/:title" element={<MovieDetail />} />

                    <Route path="/custom" element={<CustomService />} />
                    <Route path="/tv" element={<Tv />} />
                    <Route path="/*" element={<NotFound />} />
                </Routes>
            </BrowserRouter>
        </div>
    );
}

export default App;