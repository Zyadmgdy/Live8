// Temporary userService that works without Firebase setup
export const userService = {
  // Save or update user profile
  async saveUserProfile(userId, profileData) {
    console.log('Saving profile for:', userId, profileData);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    localStorage.setItem(`userProfile_${userId}`, JSON.stringify(profileData));
    return true;
  },

  // Get user profile
  async getUserProfile(userId) {
    console.log('Getting profile for:', userId);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    const profile = localStorage.getItem(`userProfile_${userId}`);
    return profile ? JSON.parse(profile) : null;
  },

  // Upload profile picture
  async uploadProfilePicture(userId, file) {
    console.log('Uploading image for:', userId, file.name);
    // Simulate upload
    await new Promise(resolve => setTimeout(resolve, 1000));
    // Return a placeholder image URL
    return 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80';
  },

  // Save order to user's order history
  async saveOrder(userId, orderData) {
    console.log('Saving order for:', userId, orderData);
    await new Promise(resolve => setTimeout(resolve, 500));
    const orders = JSON.parse(localStorage.getItem(`userOrders_${userId}`) || '[]');
    orders.push({
      ...orderData,
      id: `ORD-${Date.now()}`,
      createdAt: new Date().toISOString()
    });
    localStorage.setItem(`userOrders_${userId}`, JSON.stringify(orders));
    return `ORD-${Date.now()}`;
  },

  // Get user's orders
  async getUserOrders(userId) {
    console.log('Getting orders for:', userId);
    await new Promise(resolve => setTimeout(resolve, 500));
    const orders = JSON.parse(localStorage.getItem(`userOrders_${userId}`) || '[]');
    return orders;
  },

  // Update user profile in Firebase Auth
  async updateAuthProfile(user, profileData) {
    console.log('Updating auth profile:', profileData);
    await new Promise(resolve => setTimeout(resolve, 500));
    // In a real app, this would update Firebase Auth
    // For now, we'll just simulate it
    return true;
  },

  // Delete user data
  async deleteUserData(userId) {
    console.log('Deleting data for:', userId);
    await new Promise(resolve => setTimeout(resolve, 500));
    localStorage.removeItem(`userProfile_${userId}`);
    localStorage.removeItem(`userOrders_${userId}`);
    return true;
  }
};