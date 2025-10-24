import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { onAuthStateChanged, updateProfile } from 'firebase/auth';
import { auth } from '../firebaseConfig';
import { userService } from '../services/userService';
import { 
  User, 
  Mail, 
  Calendar, 
  MapPin, 
  Edit3, 
  ShoppingBag, 
  Heart, 
  Star, 
  Package,
  Settings,
  Camera,
  Download,
  Trash2,
  Plus,
  Minus
} from 'lucide-react';

const Portfolio = () => {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [userOrders, setUserOrders] = useState([]);
  const [userProfile, setUserProfile] = useState(null);
  const [profileData, setProfileData] = useState({
    displayName: '',
    phone: '',
    address: '',
    bio: '',
    photoURL: ''
  });
  
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const localOrders = useSelector((state) => state.appReducer.orders || []);
  const wishlistItems = useSelector((state) => state.wishlistReducer?.items || []);
  const cartProducts = useSelector((state) => state.appReducer.products || []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setUser(user);
        await loadUserData(user.uid);
        setProfileData(prev => ({
          ...prev,
          displayName: user.displayName || '',
          email: user.email,
          photoURL: user.photoURL || ''
        }));
      } else {
        navigate('/sign');
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  const loadUserData = async (userId) => {
    try {
      setIsLoading(true);
      
      // Load user profile from Firestore
      const profile = await userService.getUserProfile(userId);
      if (profile) {
        setUserProfile(profile);
        setProfileData(prev => ({ ...prev, ...profile }));
        dispatch(updateUserProfile(profile));
      }

      // Load user orders from Firestore
      const orders = await userService.getUserOrders(userId);
      setUserOrders(orders);

      // Combine with local orders and update Redux
      const allOrders = [...orders, ...localOrders];
      dispatch(setOrders(allOrders));

    } catch (error) {
      console.error('Error loading user data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveProfile = async () => {
    if (!user) return;

    try {
      setIsLoading(true);

      // Update Firebase Auth profile
      if (profileData.displayName !== user.displayName || profileData.photoURL !== user.photoURL) {
        await userService.updateAuthProfile(user, {
          displayName: profileData.displayName,
          photoURL: profileData.photoURL
        });
      }

      // Save to Firestore
      await userService.saveUserProfile(user.uid, {
        displayName: profileData.displayName,
        phone: profileData.phone,
        address: profileData.address,
        bio: profileData.bio,
        photoURL: profileData.photoURL,
        updatedAt: new Date().toISOString()
      });

      // Update local state
      setUser({ ...user, displayName: profileData.displayName, photoURL: profileData.photoURL });
      dispatch(updateUserProfile(profileData));
      
      setIsEditing(false);
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Error updating profile: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file || !user) return;

    // Validate file type and size
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }
    
    if (file.size > 5 * 1024 * 1024) { // 5MB limit
      alert('Please select an image smaller than 5MB');
      return;
    }

    try {
      setIsLoading(true);
      
      // Upload image to Firebase Storage
      const downloadURL = await userService.uploadProfilePicture(user.uid, file);
      
      // Update profile with new image URL
      setProfileData(prev => ({ ...prev, photoURL: downloadURL }));
      
      // Update Firebase Auth profile
      await userService.updateAuthProfile(user, { photoURL: downloadURL });
      
      // Save to Firestore
      await userService.saveUserProfile(user.uid, {
        photoURL: downloadURL,
        updatedAt: new Date().toISOString()
      });

      // Update local user state
      setUser({ ...user, photoURL: downloadURL });

      alert('Profile picture updated successfully!');
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Error uploading profile picture: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleExportData = async () => {
    const userData = {
      profile: userProfile,
      orders: userOrders,
      wishlist: wishlistItems,
      cart: cartProducts,
      exportedAt: new Date().toISOString()
    };

    const dataStr = JSON.stringify(userData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `shopstyle-data-${user.uid}-${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDeleteAccount = async () => {
    if (!user) return;
    
    const confirmDelete = window.confirm(
      'Are you sure you want to delete your account? This action cannot be undone. All your data will be permanently deleted.'
    );
    
    if (!confirmDelete) return;

    try {
      setIsLoading(true);
      await userService.deleteUserData(user.uid);
      alert('Account data marked for deletion. Please contact support for complete account removal.');
    } catch (error) {
      console.error('Error deleting account:', error);
      alert('Error deleting account: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const getUserInitials = () => {
    if (user?.displayName) {
      return user.displayName.charAt(0).toUpperCase();
    }
    if (user?.email) {
      return user.email.charAt(0).toUpperCase();
    }
    return 'U';
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    
    if (timestamp.seconds) {
      // Firestore timestamp
      return new Date(timestamp.seconds * 1000).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } else if (typeof timestamp === 'string') {
      // ISO string
      return new Date(timestamp).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    }
    
    return 'N/A';
  };

  const allOrders = [...userOrders, ...localOrders].sort((a, b) => {
    const dateA = a.createdAt?.seconds ? a.createdAt.seconds * 1000 : new Date(a.timestamp);
    const dateB = b.createdAt?.seconds ? b.createdAt.seconds * 1000 : new Date(b.timestamp);
    return new Date(dateB) - new Date(dateA);
  });

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            {/* Profile Picture */}
            <div className="relative group">
              {profileData.photoURL ? (
                <img 
                  src={profileData.photoURL} 
                  alt="Profile"
                  className="w-24 h-24 rounded-full object-cover shadow-lg"
                />
              ) : (
                <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                  {getUserInitials()}
                </div>
              )}
              <label className="absolute bottom-0 right-0 bg-blue-500 text-white p-2 rounded-full shadow-lg hover:bg-blue-600 transition-colors duration-200 cursor-pointer">
                <Camera className="w-4 h-4" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  disabled={isLoading}
                />
              </label>
            </div>

            {/* User Info */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {user.displayName || 'User'}
              </h1>
              <p className="text-gray-600 mb-4 flex items-center justify-center md:justify-start gap-2">
                <Mail className="w-4 h-4" />
                {user.email}
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <div className="flex items-center gap-2 text-gray-500">
                  <Calendar className="w-4 h-4" />
                  Joined {new Date(user.metadata.creationTime).toLocaleDateString()}
                </div>
                <div className="flex items-center gap-2 text-gray-500">
                  <ShoppingBag className="w-4 h-4" />
                  {allOrders.length} Orders
                </div>
                <div className="flex items-center gap-2 text-gray-500">
                  <Heart className="w-4 h-4" />
                  {wishlistItems.length} Wishlisted
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3">
              <button
                onClick={() => setIsEditing(!isEditing)}
                disabled={isLoading}
                className="bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-600 transition-colors duration-200 flex items-center gap-2 disabled:opacity-50"
              >
                <Edit3 className="w-4 h-4" />
                {isEditing ? 'Cancel' : 'Edit Profile'}
              </button>
              
              <button
                onClick={handleExportData}
                disabled={isLoading}
                className="bg-green-500 text-white px-6 py-3 rounded-xl hover:bg-green-600 transition-colors duration-200 flex items-center gap-2 disabled:opacity-50"
              >
                <Download className="w-4 h-4" />
                Export Data
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sticky top-8">
              <nav className="space-y-2">
                {[
                  { id: 'profile', label: 'Profile', icon: User },
                  { id: 'orders', label: 'Orders', icon: Package },
                  { id: 'wishlist', label: 'Wishlist', icon: Heart },
                  { id: 'cart', label: 'Cart', icon: ShoppingBag },
                  { id: 'settings', label: 'Settings', icon: Settings },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    disabled={isLoading}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 disabled:opacity-50 ${
                      activeTab === item.id
                        ? 'bg-blue-50 text-blue-600 border border-blue-200'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Content Area */}
          <div className="lg:col-span-3">
            {isLoading && (
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-blue-700">Loading...</span>
                </div>
              </div>
            )}

            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Profile Information</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={profileData.displayName}
                      onChange={(e) => setProfileData(prev => ({ ...prev, displayName: e.target.value }))}
                      disabled={!isEditing || isLoading}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:text-gray-500"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={user.email}
                      disabled
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-gray-100 text-gray-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={profileData.phone}
                      onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
                      disabled={!isEditing || isLoading}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:text-gray-500"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Address
                    </label>
                    <input
                      type="text"
                      value={profileData.address}
                      onChange={(e) => setProfileData(prev => ({ ...prev, address: e.target.value }))}
                      disabled={!isEditing || isLoading}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:text-gray-500"
                      placeholder="123 Main Street, City, State"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Bio
                    </label>
                    <textarea
                      value={profileData.bio}
                      onChange={(e) => setProfileData(prev => ({ ...prev, bio: e.target.value }))}
                      disabled={!isEditing || isLoading}
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:text-gray-500"
                      placeholder="Tell us about yourself..."
                    />
                  </div>
                </div>

                {isEditing && (
                  <div className="flex gap-4 mt-8">
                    <button
                      onClick={handleSaveProfile}
                      disabled={isLoading}
                      className="bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-600 transition-colors duration-200 disabled:opacity-50"
                    >
                      {isLoading ? 'Saving...' : 'Save Changes'}
                    </button>
                    <button
                      onClick={() => setIsEditing(false)}
                      disabled={isLoading}
                      className="bg-gray-500 text-white px-6 py-3 rounded-xl hover:bg-gray-600 transition-colors duration-200 disabled:opacity-50"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Order History</h2>
                
                {allOrders.length === 0 ? (
                  <div className="text-center py-12">
                    <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No orders yet</h3>
                    <p className="text-gray-500 mb-6">Start shopping to see your orders here</p>
                    <button
                      onClick={() => navigate('/')}
                      className="bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-600 transition-colors duration-200"
                    >
                      Start Shopping
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {allOrders.map((order, index) => (
                      <div key={order.id || index} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow duration-200">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="font-semibold text-gray-900 text-lg">Order #{order.id}</h3>
                            <p className="text-gray-500 text-sm">
                              Placed on {formatDate(order.createdAt || order.timestamp)}
                            </p>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            order.status === 'completed' 
                              ? 'bg-green-100 text-green-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {order.status || 'Completed'}
                          </span>
                        </div>
                        
                        {order.items && (
                          <div className="mb-4">
                            <p className="text-sm text-gray-600 mb-2">
                              {order.items.length} item{order.items.length > 1 ? 's' : ''}
                            </p>
                            <div className="flex gap-2 flex-wrap">
                              {order.items.slice(0, 4).map((item, idx) => (
                                <img 
                                  key={idx}
                                  src={item.image} 
                                  alt={item.title}
                                  className="w-12 h-12 object-cover rounded-lg border border-gray-200"
                                />
                              ))}
                              {order.items.length > 4 && (
                                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-xs text-gray-500">
                                  +{order.items.length - 4}
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                        
                        <div className="flex justify-between items-center">
                          <span className="text-gray-900 font-semibold text-lg">
                            ${order.total?.toFixed(2) || '0.00'}
                          </span>
                          <div className="flex gap-2">
                            <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                              View Details
                            </button>
                            <button className="text-green-600 hover:text-green-700 font-medium text-sm">
                              Reorder
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Wishlist Tab */}
            {activeTab === 'wishlist' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">My Wishlist</h2>
                
                {wishlistItems.length === 0 ? (
                  <div className="text-center py-12">
                    <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Your wishlist is empty</h3>
                    <p className="text-gray-500 mb-6">Save items you love for later</p>
                    <button
                      onClick={() => navigate('/')}
                      className="bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-600 transition-colors duration-200"
                    >
                      Explore Products
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {wishlistItems.map((item) => (
                      <div key={item.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow duration-200 group">
                        <div className="relative">
                          <img 
                            src={item.image} 
                            alt={item.title}
                            className="w-full h-48 object-contain mb-4 rounded-lg"
                          />
                          <button className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors duration-200 opacity-0 group-hover:opacity-100">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                          {item.title}
                        </h3>
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-bold text-blue-600">
                            ${item.price}
                          </span>
                          <div className="flex gap-2">
                            <button className="bg-blue-500 text-white px-3 py-2 rounded-lg hover:bg-blue-600 transition-colors duration-200 text-sm">
                              Add to Cart
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Cart Tab */}
            {activeTab === 'cart' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Shopping Cart</h2>
                
                {cartProducts.length === 0 ? (
                  <div className="text-center py-12">
                    <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Your cart is empty</h3>
                    <p className="text-gray-500 mb-6">Add some items to get started</p>
                    <button
                      onClick={() => navigate('/')}
                      className="bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-600 transition-colors duration-200"
                    >
                      Continue Shopping
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cartProducts.map((item) => (
                      <div key={item.id} className="flex items-center gap-4 border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow duration-200">
                        <img 
                          src={item.image} 
                          alt={item.title}
                          className="w-16 h-16 object-contain rounded-lg"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 line-clamp-1">{item.title}</h3>
                          <p className="text-gray-600 text-sm">${item.price} each</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button className="p-1 rounded-full hover:bg-gray-100">
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="px-3 py-1 border border-gray-300 rounded-md">
                            {item.quantity}
                          </span>
                          <button className="p-1 rounded-full hover:bg-gray-100">
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-900">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    ))}
                    
                    <div className="border-t border-gray-200 pt-4">
                      <div className="flex justify-between items-center text-lg font-semibold mb-4">
                        <span>Total:</span>
                        <span>
                          ${cartProducts.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2)}
                        </span>
                      </div>
                      <button
                        onClick={() => navigate('/payment')}
                        className="w-full bg-blue-500 text-white py-3 rounded-xl hover:bg-blue-600 transition-colors duration-200"
                      >
                        Proceed to Checkout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Account Settings</h2>
                
                <div className="space-y-6">
                  <div className="border border-gray-200 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Privacy Settings</h3>
                    <div className="space-y-3">
                      <label className="flex items-center gap-3">
                        <input type="checkbox" className="rounded text-blue-500" defaultChecked />
                        <span className="text-gray-700">Email notifications</span>
                      </label>
                      <label className="flex items-center gap-3">
                        <input type="checkbox" className="rounded text-blue-500" defaultChecked />
                        <span className="text-gray-700">SMS notifications</span>
                      </label>
                      <label className="flex items-center gap-3">
                        <input type="checkbox" className="rounded text-blue-500" />
                        <span className="text-gray-700">Share usage data</span>
                      </label>
                    </div>
                  </div>

                  <div className="border border-gray-200 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Data Management</h3>
                    <div className="space-y-4">
                      <button
                        onClick={handleExportData}
                        disabled={isLoading}
                        className="w-full bg-green-500 text-white py-3 rounded-xl hover:bg-green-600 transition-colors duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
                      >
                        <Download className="w-4 h-4" />
                        Export All Data
                      </button>
                      <button 
                        onClick={handleDeleteAccount}
                        disabled={isLoading}
                        className="w-full bg-red-500 text-white py-3 rounded-xl hover:bg-red-600 transition-colors duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete Account Data
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;