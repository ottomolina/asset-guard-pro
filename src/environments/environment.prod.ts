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
    PRESET_UPLOAD: 'preset_ionic',
    API_UPLOAD: `https://api.cloudinary.com/v1_1/{CLOUD_NAME}/image/upload`,
    CLOUD_NAME: 'kvk5vecf'
  }
};
