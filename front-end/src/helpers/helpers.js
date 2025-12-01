import axios from "axios";
import Vue from "vue";
import VueFlashMessage from 'vue-flash-message';
import 'vue-flash-message/dist/vue-flash-message.min.css';

Vue.use(VueFlashMessage, {
    messageOptions: {
        timeout: 3000,
        pauseOnInteract: true
    }
});

const vm = new Vue();
const baseURL = 'http://localhost:3000/words/';

const handleError = fn => (...params) =>
    fn(...params).catch(error => {
        // vm.flash(`${error.response.status}: ${error.response.statusText}`, 'error');
        const msg = error && error.response
            ? `${error.response.status}: ${error.response.statusText}`
            : (error && error.message) || 'Unknown error';
        vm.flash(msg, 'error');
        // Log to console for debugging
        console.error('API error', error);
    });

export const api = {
    getWord: handleError(async id => {
        const res = await axios.get(baseURL + id);
        return res.data;
    }),
    // getWords: async () => {
    //     try {
    //         const res = await axios.get(baseURL);
    //         if (!res.data || typeof res.data !== 'object') {
    //             return [];
    //         }

    //         return Array.isArray(res.data) ? res.data : [];
    //     } catch (error) {
    //         if (error.response && error.response.status === 404) {
    //             return [];
    //         }
    //         const msg = error.response
    //             ? `${error.response.status}: ${error.response.statusText}`
    //             : error.message || 'Unknown error';
    //         vm.flash(msg, 'error');
    //         console.error('API error', error);
    //         return [];
    //     }
    // },
    getWords: handleError(async () => {
        const res = await axios.get(baseURL);
        return res.data;
    }),
    deleteWord: handleError(async id =>{
        const res = await axios.delete(baseURL + id);
        return res.data;
    }),
    createWord: handleError(async payload => {
        const res = await axios.post(baseURL, payload);
        return res.data;
    }),
    updateWord: handleError(async payload => {
        const res = await axios.put(baseURL + payload._id, payload);
        return res.data;
    })
};
