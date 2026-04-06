import { createApp } from 'vue';
import App from './App.vue';
import Toast from 'vue-toastification';
import 'vue-toastification/dist/index.css'
import './input.css';

import 'primeicons/primeicons.css';

import router from './router';

const app = createApp(App);

//associates router w/ app
app.use(router);
app.use(Toast);

app.mount('#app');
