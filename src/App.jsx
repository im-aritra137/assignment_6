import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import Stats from './components/Stats';
import ProductGrid from './components/ProductGrid';
import Steps from './components/Steps';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import products from './data/products.json';

function App() {
  const [cart, setCart] = useState([]);
  const [showProducts, setShowProducts] = useState(true);
  const [showCart, setShowCart] = useState(false);

  const addToCart = (product) => {
    setCart([...cart, product]);
    toast.success(`${product.name} added to cart`);
  };

  const proceedToCheckout = () => {
    if (cart.length === 0) {
      toast.warning('Your cart is empty!');
      return;
    }
    const total = cart.reduce((sum, p) => sum + p.price, 0).toFixed(2);
    toast.success(`Order placed! Total: $${total}`);
    setCart([]);
    setShowCart(false);
    setShowProducts(true);
  };

  return (
    <div className="bg-white">
      <ToastContainer
        position="bottom-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      <Navbar cartCount={cart.length} />
      <Banner />
      <Stats />

      <ProductGrid
        products={products}
        onAddToCart={addToCart}
        cart={cart}
        setCart={setCart}
        showProducts={showProducts}
        setShowProducts={setShowProducts}
        showCart={showCart}
        setShowCart={setShowCart}
        onCheckout={proceedToCheckout}
      />

      <Steps />
      <Pricing />

      <section className="py-24 bg-gradient-to-r from-indigo-600 via-purple-600 to-purple-700 text-white text-center">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight leading-tight">
            Ready to Transform Your Workflow?
          </h2>
          <p className="text-lg opacity-90 mb-4">
            Join thousands of professionals who are already using DigiTools to work smarter.
          </p>
          <p className="text-lg opacity-90 mb-12">
            Start your free trial today.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 items-center justify-center mb-8">
            <button
              onClick={() => {
                toast.success('Exploring products...');
              }}
              className="inline-flex items-center justify-center px-10 py-4 bg-white text-indigo-600 font-bold rounded-2xl hover:shadow-xl hover:scale-105 transition text-lg"
            >
              Explore Products
            </button>
            <button
              onClick={() => {
                toast.success('Viewing pricing...');
              }}
              className="inline-flex items-center justify-center px-10 py-4 border-2 border-white text-white font-bold rounded-2xl hover:bg-white hover:text-indigo-600 transition text-lg"
            >
              View Pricing
            </button>
          </div>
          <p className="text-sm opacity-80">
            14-day free trial • No credit card required • Cancel anytime
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default App;