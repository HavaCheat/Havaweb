import { useState } from 'react';
import { ExternalLink, X } from 'lucide-react';

function App() {
  const [showPopup, setShowPopup] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

  const handleProductClick = (productName: string) => {
    setSelectedProduct(productName);
    setShowPopup(true);
  };

  const handlePurchase = () => {
    window.open('https://discord.gg/fhHX3apbYv', '_blank');
    setShowPopup(false);
  };

  return (
    <div className="min-h-screen bg-black overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-black via-red-950 to-black animate-gradient-shift"></div>
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,0,0,0.1),transparent_50%)] animate-pulse-slow"></div>

      {/* Floating particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-red-500 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 10}s`
            }}
          ></div>
        ))}
      </div>

      {/* Header */}
      <header className="relative z-10 py-6 px-8 animate-slide-down">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4 group">
            <div className="w-16 h-16 rounded-lg overflow-hidden shadow-[0_0_30px_rgba(255,0,0,0.5)] group-hover:shadow-[0_0_50px_rgba(255,0,0,0.8)] transition-all duration-300 animate-pulse-glow">
              <img src="/logo.png" alt="Hava Cheat Logo" className="w-full h-full object-cover" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-red-500 via-red-600 to-red-700 bg-clip-text text-transparent animate-text-glow">
              Hava Cheat
            </h1>
          </div>

          <button
            onClick={() => window.open('https://discord.gg/fhHX3apbYv', '_blank')}
            className="group relative px-8 py-3 bg-gradient-to-r from-red-600 to-red-800 rounded-lg font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-110 hover:shadow-[0_0_30px_rgba(255,0,0,0.6)] animate-bounce-subtle"
          >
            <span className="relative z-10 flex items-center space-x-2">
              <ExternalLink className="w-5 h-5" />
              <span>Join Discord</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-red-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute inset-0 bg-red-400 blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 py-20 px-8 animate-fade-in">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-7xl font-bold mb-6 bg-gradient-to-r from-red-400 via-red-600 to-red-800 bg-clip-text text-transparent animate-scale-in neon-text">
            Premium Mta Cheats
          </h2>
          <p className="text-2xl text-red-300 mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            Hava Cheat
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent mx-auto animate-expand"></div>
        </div>
      </section>

      {/* Products Section */}
      <section className="relative z-10 py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent animate-slide-up neon-text">
            Our Products
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* North Menu Product */}
            <div
              onClick={() => handleProductClick('North Menu')}
              className="group relative bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 cursor-pointer overflow-hidden border-2 border-red-900/50 hover:border-red-500 transition-all duration-500 animate-slide-up hover:scale-105 hover:shadow-[0_0_50px_rgba(255,0,0,0.5)]"
              style={{ animationDelay: '0.1s' }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-red-900 rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>

              <div className="relative z-10">
                <div className="w-full h-48 bg-gradient-to-br from-red-950 to-black rounded-xl mb-6 flex items-center justify-center overflow-hidden group-hover:shadow-[0_0_30px_rgba(255,0,0,0.4)] transition-all duration-300 p-4">
                  <img src="/North.png" alt="North Menu" className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-300" />
                </div>

                <h4 className="text-3xl font-bold text-red-400 mb-4 group-hover:text-red-300 transition-colors duration-300">
                  North Menu
                </h4>
                <p className="text-gray-400 mb-6 group-hover:text-gray-300 transition-colors duration-300">
                  Advanced gaming menu with premium features
                </p>

                <button className="w-full py-3 bg-gradient-to-r from-red-600 to-red-800 rounded-lg font-semibold text-white hover:from-red-500 hover:to-red-700 transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(255,0,0,0.5)]">
                  View Details
                </button>
              </div>
            </div>

            {/* Placeholder for more products */}
            <div className="group relative bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 overflow-hidden border-2 border-red-900/50 hover:border-red-500 transition-all duration-500 animate-slide-up opacity-50 hover:opacity-100"
              style={{ animationDelay: '0.2s' }}>
              <div className="relative z-10">
                <div className="w-full h-48 bg-gradient-to-br from-red-950 to-black rounded-xl mb-6 flex items-center justify-center">
                  <span className="text-4xl text-red-500/50">Coming Soon</span>
                </div>
                <h4 className="text-3xl font-bold text-red-400/50 mb-4">Atlas Menu Soon...</h4>
                <p className="text-gray-500 mb-6">Stay tuned for more premium cheats</p>
              </div>
            </div>

            <div className="group relative bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 overflow-hidden border-2 border-red-900/50 hover:border-red-500 transition-all duration-500 animate-slide-up opacity-50 hover:opacity-100"
              style={{ animationDelay: '0.3s' }}>
              <div className="relative z-10">
                <div className="w-full h-48 bg-gradient-to-br from-red-950 to-black rounded-xl mb-6 flex items-center justify-center">
                  <span className="text-4xl text-red-500/50">Coming Soon</span>
                </div>
                <h4 className="text-3xl font-bold text-red-400/50 mb-4">Soon...</h4>
                <p className="text-gray-500 mb-6">Stay tuned for more premium cheats</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="relative z-10 py-20 px-8 animate-fade-in">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-5xl font-bold mb-8 bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent neon-text">
            Get In Touch
          </h3>
          <p className="text-xl text-gray-400 mb-8">
            Join our Discord community for support and updates
          </p>
          <button
            onClick={() => window.open('https://discord.gg/fhHX3apbYv', '_blank')}
            className="group relative px-12 py-4 bg-gradient-to-r from-red-600 to-red-800 rounded-xl font-bold text-white text-xl overflow-hidden transition-all duration-300 hover:scale-110 hover:shadow-[0_0_40px_rgba(255,0,0,0.6)] animate-pulse-glow"
          >
            <span className="relative z-10 flex items-center space-x-3">
              <ExternalLink className="w-6 h-6" />
              <span>Join Our Discord</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-red-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-8 px-8 border-t border-red-900/30 animate-fade-in">
        <div className="max-w-7xl mx-auto text-center text-gray-500">
          <p>&copy;Hava Cheat MTA</p>
        </div>
      </footer>

      {/* Product Popup */}
      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setShowPopup(false)}
          ></div>

          <div className="relative bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 max-w-md w-full border-2 border-red-500 shadow-[0_0_50px_rgba(255,0,0,0.5)] animate-scale-in">
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors duration-300"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="text-center">
              <div className="w-24 h-24 rounded-full overflow-hidden flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(255,0,0,0.5)] animate-pulse-glow">
                <img src="/North.png" alt="North Menu" className="w-full h-full object-cover" />
              </div>

              <h3 className="text-4xl font-bold text-red-400 mb-4 neon-text">
                {selectedProduct}
              </h3>
              <p className="text-gray-400 mb-8">
                Ready to purchase? Join our Discord to complete your order and get instant access!
              </p>

              <button
                onClick={handlePurchase}
                className="group relative w-full py-4 bg-gradient-to-r from-red-600 to-red-800 rounded-xl font-bold text-white text-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,0,0,0.6)]"
              >
                <span className="relative z-10 flex items-center justify-center space-x-2">
                  <ExternalLink className="w-5 h-5" />
                  <span>Purchase on Discord</span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-red-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
