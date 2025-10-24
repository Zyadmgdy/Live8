import { 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc,
  collection,
  query,
  where,
  getDocs,
  orderBy,
  Timestamp 
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from './firebaseConfig';

export const userService = {
  // Save or update user profile
  async saveUserProfile(userId, profileData) {
    try {
      const userRef = doc(db, 'users', userId);
      await setDoc(userRef, {
        ...profileData,
        updatedAt: Timestamp.now()
      }, { merge: true });
      return true;
    } catch (error) {
      console.error('Error saving user profile:', error);
      throw error;
    }
  },

  // Get user profile
  async getUserProfile(userId) {
    try {
      const userRef = doc(db, 'users', userId);
      const userSnap = await getDoc(userRef);
      return userSnap.exists() ? userSnap.data() : null;
    } catch (error) {
      console.error('Error getting user profile:', error);
      throw error;
    }
  },

  // Upload profile picture
  async uploadProfilePicture(userId, file) {
    try {
      const storageRef = ref(storage, `profile-pictures/${userId}/${file.name}`);
      const snapshot = await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(snapshot.ref);
      return downloadURL;
    } catch (error) {
      console.error('Error uploading profile picture:', error);
      throw error;
    }
  },

  // Save order to user's order history
  async saveOrder(userId, orderData) {
    try {
      const orderRef = doc(collection(db, 'users', userId, 'orders'));
      await setDoc(orderRef, {
        ...orderData,
        createdAt: Timestamp.now(),
        status: 'completed'
      });
      return orderRef.id;
    } catch (error) {
      console.error('Error saving order:', error);
      throw error;
    }
  },

  // Get user's orders
  async getUserOrders(userId) {
    try {
      const ordersRef = collection(db, 'users', userId, 'orders');
      const q = query(ordersRef, orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      console.error('Error getting user orders:', error);
      throw error;
    }
  },

  // Update user profile in Firebase Auth
  async updateAuthProfile(user, profileData) {
    try {
      const { updateProfile } = await import('firebase/auth');
      await updateProfile(user, {
        displayName: profileData.displayName,
        // photoURL: profileData.photoURL // Uncomment if you want to update photo
      });
      return true;
    } catch (error) {
      console.error('Error updating auth profile:', error);
      throw error;
    }
  }
};