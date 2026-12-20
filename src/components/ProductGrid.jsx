import React, { useState } from 'react';

export default function ProductGrid({ products, onAddToCart, cart, setCart, showProducts, setShowProducts, showCart, setShowCart, onCheckout }) {
  const [buttonStates, setButtonStates] = useState({});

  const tagColors = {
    'popular': 'bg-yellow-50 text-yellow-700 border border-yellow-200',
    'new': 'bg-green-50 text-green-700 border border-green-200',
    'best seller': 'bg-blue-50 text-blue-700 border border-blue-200'
  };

  const addToCart = (product) => {
    setCart([...cart, product]);
    onAddToCart(product);
    // Show "Added to cart" message on button
    setButtonStates(prev => ({
      ...prev,
      [product.id]: 'added'
    }));
    // Revert back to "Buy Now" after 2 seconds
    setTimeout(() => {
      setButtonStates(prev => ({
        ...prev,
        [product.id]: 'buying'
      }));
    }, 2000);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const proceedToCheckout = () => {
    if (cart.length === 0) return;
    onCheckout();
  };

  return (
    <section id="tools" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="text-xs font-black uppercase tracking-widest text-indigo-600 mb-4">
            Our collection
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight">
            Premium Digital Tools
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            Choose from our curated collection of premium digital products designed to boost your productivity and creativity.
          </p>

          <div className="flex justify-center gap-4 mb-12">
            <button
              onClick={() => {
                setShowProducts(true);
                setShowCart(false);
              }}
              className={`px-8 py-3 rounded-2xl font-bold text-sm transition-all duration-200 ${
                showProducts
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg -translate-y-0.5'
                  : 'bg-white text-gray-800 border-2 border-gray-200 hover:border-indigo-600'
              }`}
            >
              Products
            </button>
            <button
              onClick={() => {
                setShowProducts(false);
                setShowCart(true);
              }}
              className={`px-8 py-3 rounded-2xl font-bold text-sm transition-all duration-200 ${
                showCart
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg -translate-y-0.5'
                  : 'bg-white text-gray-800 border-2 border-gray-200 hover:border-indigo-600'
              }`}
            >
              Cart ({cart.length})
            </button>
          </div>
        </div>

        {showProducts && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <article
                key={product.id}
                className="group bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 relative"
              >
                <div className="absolute top-6 right-6">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${tagColors[product.tagType] || tagColors['popular']}`}>
                    {product.tag}
                  </span>
                </div>
                <div className="mb-4 w-16 h-16 bg-transparent border-2 border-indigo-200 rounded-full flex items-center justify-center flex-shrink-0">
                  <img
                    src={product.icon}
                    alt={product.name}
                    className="w-8 h-8 object-cover"
                  />
                </div>
                <h3 className="text-lg font-black text-gray-900 mb-2">{product.name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 h-12">
                  {product.description}
                </p>
                <div className="mb-6">
                  <ul className="space-y-2">
                    {product.features.slice(0, 3).map((feature, idx) => (
                      <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                        <span className="text-indigo-600 font-bold flex-shrink-0">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-3xl font-black text-indigo-600">${product.price}</div>
                    <div className="text-xs text-gray-500 font-semibold">{product.period}</div>
                  </div>
                </div>
                <button
                  onClick={() => addToCart(product)}
                  className={`w-full py-2.5 rounded-2xl font-bold transition text-sm ${
                    buttonStates[product.id] === 'added'
                      ? 'bg-green-600 text-white'
                      : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-lg hover:-translate-y-0.5'
                  }`}
                >
                  {buttonStates[product.id] === 'added' ? '✓ Added to cart' : 'Buy Now'}
                </button>
              </article>
            ))}
          </div>
        )}

        {showCart && (
          <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-8">
            <h2 className="text-3xl font-black text-gray-900 mb-8">Your Cart</h2>
            {cart.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">Your cart is empty.</p>
              </div>
            ) : (
              <>
                <div className="space-y-4 mb-8">
                  {cart.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200 hover:border-indigo-200 transition"
                    >
                      <div className="flex items-center gap-4">
                        <img
                          src={item.icon}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div>
                          <p className="font-black text-gray-900">{item.name}</p>
                          <p className="text-sm text-gray-600">${item.price} · {item.period}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromCart(index)}
                        className="px-4 py-2 bg-red-600 text-white rounded-2xl hover:bg-red-700 font-bold text-sm transition"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
                <div className="border-t-2 border-gray-200 pt-6 mb-8">
                  <div className="flex justify-between items-center">
                    <p className="text-lg font-black text-gray-900">
                      Total ({cart.length} items):
                    </p>
                    <p className="text-3xl font-black text-indigo-600">
                      ${cart.reduce((sum, p) => sum + p.price, 0).toFixed(2)}
                    </p>
                  </div>
                </div>
                <button
                  onClick={proceedToCheckout}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-2xl font-bold hover:shadow-lg hover:-translate-y-0.5 transition text-lg"
                >
                  Proceed to Checkout
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}



