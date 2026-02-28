import React, { useState, useEffect } from 'react';
import { 
  Search, MapPin, ShoppingCart, User, Home, Package, 
  TrendingUp, CheckCircle, Clock, Truck, Map, Bell, 
  PlusCircle, Star, ChevronRight, Navigation
} from 'lucide-react';

// --- MOCK DATA ---
const CATEGORIES = ['All', 'Vegetables', 'Tubers', 'Grains', 'Poultry', 'Fruits'];

const MOCK_PRODUCTS = [
  { id: 1, name: "Fresh Tomatoes (Basket)", price: 15000, vendor: "Green Acres Farm", distance: "2.5 km", rating: 4.8, category: "Vegetables", emoji: "🍅" },
  { id: 2, name: "Abuja Yam (5 Tubers)", price: 12000, vendor: "Olu & Sons Agros", distance: "4.1 km", rating: 4.5, category: "Tubers", emoji: "🍠" },
  { id: 3, name: "Local Rice (50kg Bag)", price: 75000, vendor: "Kano Grains Hub", distance: "8.0 km", rating: 4.9, category: "Grains", emoji: "🌾" },
  { id: 4, name: "Live Broiler Chicken", price: 8500, vendor: "Amina Poultry", distance: "3.2 km", rating: 4.7, category: "Poultry", emoji: "🐔" },
  { id: 5, name: "Fresh Plucked Onions", price: 6000, vendor: "Green Acres Farm", distance: "2.5 km", rating: 4.6, category: "Vegetables", emoji: "🧅" },
];

const MOCK_ORDERS_SME = [
  { id: "ORD-8091", items: "1x Fresh Tomatoes", total: 15000, status: "pending", time: "10 mins ago", customer: "Chukwudi N." },
  { id: "ORD-8090", items: "2x Live Broiler", total: 17000, status: "ready_for_pickup", time: "1 hr ago", customer: "Sarah A." },
];

const MOCK_DELIVERIES = [
  { id: "DEL-442", pickup: "Green Acres Farm (2.5km)", dropoff: "Ikeja GRA (4.0km)", earnings: 1500, status: "available" },
  { id: "DEL-443", pickup: "Amina Poultry (1.1km)", dropoff: "Surulere (6.5km)", earnings: 2200, status: "available" },
];

// --- TOAST NOTIFICATION COMPONENT ---
const Toast = ({ message, isVisible }) => (
  <div className={`fixed bottom-20 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-6 py-3 rounded-full shadow-2xl transition-all duration-300 z-50 flex items-center gap-2 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}>
    <CheckCircle size={18} className="text-green-400" />
    <span className="font-medium text-sm">{message}</span>
  </div>
);

// --- MAIN APP COMPONENT ---
export default function App() {
  const [activeRole, setActiveRole] = useState('consumer'); // 'consumer', 'sme', 'rider'
  const [toastMsg, setToastMsg] = useState('');
  const [isToastVisible, setIsToastVisible] = useState(false);

  const showToast = (message) => {
    setToastMsg(message);
    setIsToastVisible(true);
    setTimeout(() => setIsToastVisible(false), 3000);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-0 sm:p-4 font-sans text-gray-800">
      
      {/* Role Switcher (For Demo Purposes) */}
      <div className="w-full max-w-md bg-white p-2 rounded-t-2xl sm:rounded-2xl shadow-sm mb-0 sm:mb-4 flex justify-between items-center z-10 border-b sm:border-none border-gray-200">
        <span className="text-xs font-semibold text-gray-500 ml-2 uppercase tracking-wider">Simulate Role:</span>
        <div className="flex bg-gray-100 rounded-lg p-1">
          {['consumer', 'sme', 'rider'].map(role => (
            <button
              key={role}
              onClick={() => setActiveRole(role)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-colors ${activeRole === role ? 'bg-white shadow-sm text-green-700' : 'text-gray-500 hover:text-gray-700'}`}
            >
              {role}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Device Frame */}
      <div className="w-full max-w-md bg-white sm:rounded-[2.5rem] shadow-2xl overflow-hidden h-[100dvh] sm:h-[850px] relative border-4 border-white flex flex-col">
        
        {/* Render App based on selected role */}
        {activeRole === 'consumer' && <ConsumerApp showToast={showToast} />}
        {activeRole === 'sme' && <SMEApp showToast={showToast} />}
        {activeRole === 'rider' && <RiderApp showToast={showToast} />}

        <Toast message={toastMsg} isVisible={isToastVisible} />
      </div>
    </div>
  );
}

// ==========================================
// 1. CONSUMER APP
// ==========================================
function ConsumerApp({ showToast }) {
  const [activeTab, setActiveTab] = useState('home');
  const [cartCount, setCartCount] = useState(0);
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = activeCategory === 'All' 
    ? MOCK_PRODUCTS 
    : MOCK_PRODUCTS.filter(p => p.category === activeCategory);

  const addToCart = () => {
    setCartCount(prev => prev + 1);
    showToast("Added to cart successfully!");
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white p-6 pb-4 rounded-b-3xl shadow-sm z-10">
        <div className="flex justify-between items-center mb-6">
          <div>
            <p className="text-xs text-gray-500 font-medium flex items-center gap-1"><MapPin size={12} className="text-orange-500"/> Delivering to</p>
            <p className="text-sm font-bold text-gray-800 flex items-center gap-1">Lagos, Nigeria <ChevronRight size={16}/></p>
          </div>
          <div className="relative">
            <div className="bg-gray-100 p-2 rounded-full cursor-pointer">
              <Bell size={20} className="text-gray-600" />
            </div>
            <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-orange-500 rounded-full border-2 border-white"></span>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search fresh food, grains, farms..." 
            className="w-full bg-gray-100 border-none rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:ring-2 focus:ring-green-500 outline-none"
          />
        </div>
      </div>

      {/* Main Content (Scrollable) */}
      <div className="flex-1 overflow-y-auto pb-24 px-4 pt-4">
        
        {/* Categories */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 mb-6">
          {CATEGORIES.map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-colors ${activeCategory === cat ? 'bg-green-700 text-white' : 'bg-white text-gray-600 border border-gray-200'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex justify-between items-end mb-4 px-1">
          <h2 className="text-lg font-bold text-gray-800">Fresh Near You</h2>
          <span className="text-xs text-green-600 font-medium cursor-pointer">View Map</span>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 gap-4">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 flex flex-col">
              <div className="bg-gray-100 rounded-xl h-28 w-full flex items-center justify-center text-5xl mb-3 relative">
                {product.emoji}
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-1.5 py-0.5 rounded-md flex items-center gap-1 shadow-sm">
                  <Star size={10} className="text-orange-400 fill-current" />
                  <span className="text-[10px] font-bold">{product.rating}</span>
                </div>
              </div>
              <h3 className="text-sm font-bold text-gray-800 leading-tight mb-1">{product.name}</h3>
              <p className="text-xs text-gray-500 mb-2 truncate">{product.vendor} • {product.distance}</p>
              <div className="mt-auto flex items-center justify-between">
                <span className="text-sm font-extrabold text-green-700">₦{product.price.toLocaleString()}</span>
                <button 
                  onClick={addToCart}
                  className="bg-orange-500 hover:bg-orange-600 text-white p-1.5 rounded-lg transition-colors"
                >
                  <PlusCircle size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="absolute bottom-0 w-full bg-white border-t border-gray-200 px-6 py-4 rounded-b-[2.5rem] flex justify-between items-center z-20 pb-8 sm:pb-4">
        <NavIcon icon={<Home />} label="Home" active={activeTab === 'home'} onClick={() => setActiveTab('home')} />
        <NavIcon icon={<Map />} label="Explore" active={activeTab === 'explore'} onClick={() => setActiveTab('explore')} />
        <div className="relative" onClick={() => setActiveTab('cart')}>
          <NavIcon icon={<ShoppingCart />} label="Cart" active={activeTab === 'cart'} />
          {cartCount > 0 && (
            <span className="absolute -top-1 right-2 bg-orange-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
              {cartCount}
            </span>
          )}
        </div>
        <NavIcon icon={<User />} label="Profile" active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} />
      </div>
    </div>
  );
}

// ==========================================
// 2. SME PRODUCER APP (DASHBOARD)
// ==========================================
function SMEApp({ showToast }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [orders, setOrders] = useState(MOCK_ORDERS_SME);

  const acceptOrder = (id) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status: 'accepted' } : o));
    showToast(`Order ${id} accepted. Locating rider...`);
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-green-800 text-white p-6 pb-8 rounded-b-3xl shadow-md z-10 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4">
          <TrendingUp size={150} />
        </div>
        
        <div className="relative z-10">
          <div className="flex justify-between items-center mb-4">
            <div>
              <p className="text-xs text-green-200 uppercase tracking-wider font-semibold">Producer Dashboard</p>
              <h1 className="text-xl font-bold">Green Acres Farm</h1>
            </div>
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <Bell size={20} />
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 flex justify-between items-center">
            <div>
              <p className="text-xs text-green-100 mb-1">Today's Sales</p>
              <p className="text-2xl font-extrabold">₦85,000</p>
            </div>
            <button className="bg-white text-green-800 text-xs font-bold px-4 py-2 rounded-lg shadow-sm">
              Withdraw
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto pb-24 px-4 pt-4 -mt-4 relative z-20">
        
        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <button className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-2 text-green-700 hover:bg-green-50 transition-colors">
            <PlusCircle size={24} />
            <span className="text-sm font-semibold">Add Product</span>
          </button>
          <button className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-2 text-orange-500 hover:bg-orange-50 transition-colors">
            <Package size={24} />
            <span className="text-sm font-semibold">Inventory (24)</span>
          </button>
        </div>

        <div className="flex justify-between items-center mb-4 px-1">
          <h2 className="text-lg font-bold text-gray-800">Pending Orders</h2>
          <span className="text-xs bg-orange-100 text-orange-700 font-bold px-2 py-1 rounded-md">{orders.filter(o=>o.status === 'pending').length} New</span>
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {orders.map(order => (
            <div key={order.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="text-xs text-gray-500">{order.id} • {order.time}</p>
                  <h3 className="text-sm font-bold text-gray-800">{order.customer}</h3>
                </div>
                <span className={`text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wide ${
                  order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                }`}>
                  {order.status.replace('_', ' ')}
                </span>
              </div>
              <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-100">
                <p className="text-sm text-gray-600 font-medium">{order.items}</p>
                <p className="text-sm font-bold text-gray-900">₦{order.total.toLocaleString()}</p>
              </div>
              
              {order.status === 'pending' ? (
                <div className="flex gap-2">
                  <button className="flex-1 border border-gray-200 text-gray-600 py-2 rounded-xl text-sm font-semibold hover:bg-gray-50">Reject</button>
                  <button 
                    onClick={() => acceptOrder(order.id)}
                    className="flex-1 bg-green-700 text-white py-2 rounded-xl text-sm font-semibold hover:bg-green-800 shadow-sm"
                  >
                    Accept Order
                  </button>
                </div>
              ) : (
                <button className="w-full bg-orange-100 text-orange-700 py-2 rounded-xl text-sm font-semibold">
                  Waiting for Rider...
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="absolute bottom-0 w-full bg-white border-t border-gray-200 px-6 py-4 rounded-b-[2.5rem] flex justify-between items-center z-20 pb-8 sm:pb-4">
        <NavIcon icon={<Home />} label="Dash" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} color="green" />
        <NavIcon icon={<Package />} label="Products" active={activeTab === 'products'} onClick={() => setActiveTab('products')} color="green" />
        <NavIcon icon={<Clock />} label="Orders" active={activeTab === 'orders'} onClick={() => setActiveTab('orders')} color="green" />
        <NavIcon icon={<User />} label="Account" active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} color="green" />
      </div>
    </div>
  );
}

// ==========================================
// 3. LOGISTICS RIDER APP
// ==========================================
function RiderApp({ showToast }) {
  const [isOnline, setIsOnline] = useState(true);
  const [activeDelivery, setActiveDelivery] = useState(null);

  const acceptDelivery = (delivery) => {
    setActiveDelivery(delivery);
    showToast("Route accepted! Navigating to pickup...");
  };

  const completeDelivery = () => {
    setActiveDelivery(null);
    showToast("Delivery complete! ₦" + activeDelivery.earnings + " added to wallet.");
  };

  return (
    <div className="flex flex-col h-full bg-gray-900 text-white relative">
      {/* Map Background Simulation */}
      <div className="absolute inset-0 z-0 opacity-40 overflow-hidden bg-gray-800">
         {/* Simple simulated grid/map lines */}
         <div className="w-full h-full bg-[linear-gradient(rgba(255,255,255,.05)1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.05)1px,transparent_1px)] bg-[size:40px_40px]"></div>
         {activeDelivery && (
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-2 border-orange-500/50 rounded-full animate-pulse"></div>
         )}
      </div>

      {/* Header */}
      <div className="p-6 pt-8 z-10 flex justify-between items-center bg-gradient-to-b from-gray-900 to-transparent">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gray-700 rounded-full border-2 border-green-500 overflow-hidden">
             <div className="w-full h-full bg-gray-600 flex items-center justify-center"><User size={24} className="text-gray-400"/></div>
          </div>
          <div>
            <h1 className="text-sm font-bold">John Doe</h1>
            <p className="text-xs text-gray-400">Rider ID: RD-092</p>
          </div>
        </div>
        
        {/* Online Toggle */}
        <div className="flex items-center gap-2 bg-gray-800 p-1.5 rounded-full border border-gray-700">
          <span className="text-[10px] font-bold uppercase tracking-wider pl-2 text-gray-300">{isOnline ? 'Online' : 'Offline'}</span>
          <button 
            onClick={() => setIsOnline(!isOnline)}
            className={`w-10 h-6 rounded-full relative transition-colors ${isOnline ? 'bg-green-500' : 'bg-gray-600'}`}
          >
            <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${isOnline ? 'left-5' : 'left-1'}`}></div>
          </button>
        </div>
      </div>

      {/* Main Content area */}
      <div className="flex-1 z-10 flex flex-col justify-end pb-24 px-4">
        
        {!isOnline ? (
          <div className="bg-gray-800 rounded-3xl p-8 text-center shadow-2xl border border-gray-700 mb-4">
            <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <Truck size={28} className="text-gray-500" />
            </div>
            <h2 className="text-xl font-bold mb-2">You are offline</h2>
            <p className="text-sm text-gray-400 mb-6">Go online to start receiving delivery requests near you.</p>
            <button onClick={() => setIsOnline(true)} className="bg-green-600 text-white w-full py-3.5 rounded-xl font-bold hover:bg-green-500 transition">Go Online</button>
          </div>
        ) : activeDelivery ? (
          /* Active Delivery State */
          <div className="bg-gray-800 rounded-3xl p-5 shadow-2xl border border-orange-500/30 mb-4 animate-in slide-in-from-bottom">
            <div className="flex justify-between items-center mb-4">
              <span className="bg-orange-500/20 text-orange-400 text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1">
                <Navigation size={12} /> Navigating
              </span>
              <span className="text-sm font-extrabold text-white">₦{activeDelivery.earnings}</span>
            </div>
            
            <div className="relative pl-6 space-y-4 mb-6">
              <div className="absolute left-[9px] top-2 bottom-2 w-0.5 bg-gray-700"></div>
              
              <div className="relative">
                <div className="absolute -left-[27px] top-1 w-4 h-4 bg-gray-900 border-2 border-orange-500 rounded-full z-10"></div>
                <p className="text-xs text-gray-400">Pickup</p>
                <p className="text-sm font-bold text-white">{activeDelivery.pickup}</p>
              </div>
              
              <div className="relative">
                <div className="absolute -left-[27px] top-1 w-4 h-4 bg-gray-900 border-2 border-green-500 rounded-full z-10"></div>
                <p className="text-xs text-gray-400">Dropoff</p>
                <p className="text-sm font-bold text-white">{activeDelivery.dropoff}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 bg-gray-700 text-white py-3.5 rounded-xl font-bold text-sm">Call Vendor</button>
              <button onClick={completeDelivery} className="flex-1 bg-green-600 text-white py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-green-900/50">Confirm Pickup</button>
            </div>
          </div>
        ) : (
          /* Available Deliveries State */
          <div className="space-y-3 mb-4">
            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider ml-2 mb-2">Nearby Requests</h2>
            {MOCK_DELIVERIES.map(delivery => (
              <div key={delivery.id} className="bg-gray-800 rounded-2xl p-4 border border-gray-700 flex flex-col gap-3">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs text-gray-400 mb-1 flex items-center gap-1"><MapPin size={12}/> {delivery.pickup}</p>
                    <p className="text-sm font-bold text-white">To: {delivery.dropoff}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-extrabold text-green-400">₦{delivery.earnings}</p>
                    <p className="text-[10px] text-gray-500">Est. 25 mins</p>
                  </div>
                </div>
                <button 
                  onClick={() => acceptDelivery(delivery)}
                  className="w-full bg-orange-600 hover:bg-orange-500 text-white py-2.5 rounded-xl text-sm font-bold transition-colors"
                >
                  Accept Delivery
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Navigation (Dark Mode) */}
      <div className="absolute bottom-0 w-full bg-gray-900 border-t border-gray-800 px-6 py-4 rounded-b-[2.5rem] flex justify-between items-center z-20 pb-8 sm:pb-4">
        <NavIcon icon={<Navigation />} label="Map" active={true} color="orange" theme="dark" />
        <NavIcon icon={<Clock />} label="History" active={false} theme="dark" />
        <NavIcon icon={<TrendingUp />} label="Earnings" active={false} theme="dark" />
        <NavIcon icon={<User />} label="Profile" active={false} theme="dark" />
      </div>
    </div>
  );
}

// --- REUSABLE BOTTOM NAV ICON ---
function NavIcon({ icon, label, active, onClick, color = "green", theme = "light" }) {
  const activeColorLight = color === "green" ? "text-green-700" : "text-orange-500";
  const activeColorDark = color === "green" ? "text-green-400" : "text-orange-500";
  
  const activeColor = theme === "dark" ? activeColorDark : activeColorLight;
  const inactiveColor = theme === "dark" ? "text-gray-500" : "text-gray-400";

  return (
    <div 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${active ? activeColor : inactiveColor}`}
    >
      {React.cloneElement(icon, { size: active ? 24 : 22, strokeWidth: active ? 2.5 : 2 })}
      <span className={`text-[10px] font-semibold ${active ? 'opacity-100' : 'opacity-70'}`}>{label}</span>
    </div>
  );
} 