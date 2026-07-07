import { createPinia } from 'pinia';
import { createApp } from 'vue';

import App from './App.vue';
import './styles/theme.css';
import './styles/global.css';

createApp(App).use(createPinia()).mount('#app');
