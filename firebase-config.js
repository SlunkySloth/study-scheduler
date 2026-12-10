// Firebase web config. Paste the values from your own Firebase project
// (Project settings > Your apps > Web app). Until then the app saves data in this browser only.
export const firebaseConfig = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  storageBucket: "PASTE_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "PASTE_SENDER_ID",
  appId: "PASTE_APP_ID",
};
// Optional: restrict sign-in to one Google account. Leave empty to allow any signed-in user
// (each user's data is still kept separate under their own uid).
export const ALLOWED_EMAIL = "";
