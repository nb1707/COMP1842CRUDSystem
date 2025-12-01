<template>
  <div class="search-view">
    <h1>Search Vocabulary</h1>

    <div class="ui form">
      <div class="fields">
        <div class="four wide field">
          <label>Language</label>
          <select v-model="language" class="ui dropdown">
            <option value="english">English</option>
            <option value="german">German</option>
            <option value="vietnamese">Vietnamese</option>
          </select>
        </div>
        <div class="eight wide field">
          <label>Query</label>
          <input type="text" v-model="query" placeholder="Type to search..." @keyup.enter="performSearch" @input="sanitizeQuery" />
        </div>
        <div class="four wide field">
          <label>Sort</label>
          <select v-model="sortDir" class="ui dropdown">
            <option value="asc">A → Z</option>
            <option value="desc">Z → A</option>
          </select>
        </div>
      </div>
      <div style="margin-top: .5rem">
        <button class="ui primary button" @click="performSearch">Search</button>
        <button class="ui button" @click="clear">Clear</button>
      </div>
    </div>

    <div style="margin-top:1rem">
      <table class="ui celled table">
        <thead>
          <tr>
            <th>English</th>
            <th>German</th>
            <th>Vietnamese</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(w, i) in results" :key="w._id || i">
            <td>{{ w.english }}</td>
            <td>{{ w.german }}</td>
            <td>{{ w.vietnamese }}</td>
          </tr>
          <tr v-if="!results.length">
            <td colspan="3">No results</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import { api } from '../helpers/helpers';

export default {
  name: 'search',
  data() {
    return {
      language: 'english',
      query: '',
      sortDir: 'asc',
      allWords: [],
      results: [],
      loading: false
    };
  },
  methods: {
    // Load all words from the API
    async loadWords() {
      this.loading = true;
      try {
        const words = await api.getWords();
        this.allWords = Array.isArray(words) ? words : [];
        this.results = this.allWords.slice();
        this.applySort();
      } catch (err) {
        console.error('Failed to load words', err);
      } finally {
        this.loading = false;
      }
    },
    performSearch() {
      const q = String(this.query || '').trim().toLowerCase();
      if (!q) {
        this.results = this.allWords.slice();
        this.applySort();
        return;
      }
      this.results = this.allWords.filter(w => {
        const v = (w[this.language] || '').toString().toLowerCase();
        return v.indexOf(q) !== -1;
      });
      this.applySort();
    },
    sanitizeQuery() {
      // remove digits and invalid symbols from the search query as the user types
      let val = String(this.query || '');
      try {
        // allow any unicode letters and spaces
        val = val.replace(/[^\p{L}\s-]/gu, '');
        // collapse multiple spaces
        val = val.replace(/\s+/g, ' ');
      } catch (e) {
        // fallback for environments without Unicode property escapes
        val = val.replace(/[^A-Za-z\s-]/g, '');
        val = val.replace(/\s+/g, ' ');
      }
      // don't aggressively trim so the user can continue typing; trim leading spaces
      val = val.replace(/^\s+/, '');
      this.query = val;
    },
    applySort() {
      const dir = this.sortDir === 'asc' ? 1 : -1;
      const lang = this.language;
      this.results.sort((a, b) => {
        const va = (a[lang] || '').toString().toLowerCase();
        const vb = (b[lang] || '').toString().toLowerCase();
        if (va < vb) return -1 * dir;
        if (va > vb) return 1 * dir;
        return 0;
      });
    },
    clear() {
      this.query = '';
      this.language = 'english';
      this.sortDir = 'asc';
      this.results = this.allWords.slice();
      this.applySort();
    }
  },
  mounted() {
    this.loadWords();
  }
};
</script>

<style scoped>
.search-view h1 { margin-bottom: 1rem }
</style>
