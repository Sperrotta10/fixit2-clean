import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

import { API_KEY, AUTH_DOMAIN, PROJECT_ID, STORAGE_BUCKET, MESSAGING_SENDER_ID, APP_ID, MEASUREMENT_ID} from '@env';


// FireBase Config
const fireBaseConfig = {
    apiKey: API_KEY,
    authDomain: AUTH_DOMAIN,
    projectId: PROJECT_ID,
    storageBucket: STORAGE_BUCKET,
    messagingSenderId: MESSAGING_SENDER_ID,
    appId: APP_ID,
    measurementId: MEASUREMENT_ID

}


// Initialize FireBase
const app = initializeApp(fireBaseConfig);
export const database = getFirestore(app);