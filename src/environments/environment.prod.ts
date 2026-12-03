export const environment = {
  production: true,
  firebaseConfig: {
    apiKey: "",
    authDomain: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: ""
  },
  CLOUDINARY: {
    PRESET_UPLOAD: '',
    API_UPLOAD: `https://api.cloudinary.com/v1_1/{CLOUD_NAME}/image/upload`,
    CLOUD_NAME: ''
  }
};
