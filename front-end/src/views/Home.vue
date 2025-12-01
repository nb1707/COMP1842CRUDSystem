<template>
  <div class="home-view">
    <div class="ui segment">
      <h1 class="ui header">Welcome to Vocab Builder</h1>
      <p class="lead">Practice vocabulary across English, German and Vietnamese.</p>
      <div class="quotes" style="margin-top:1rem">
        <div class="quote">“Learning another language is like becoming another person.” — Haruki Murakami</div>
        <div class="quote">“One language sets you in a corridor for life. Two languages open every door along the way.” — Frank Smith</div>
        <div class="quote">“The limits of my language mean the limits of my world.” — Ludwig Wittgenstein</div>
      </div>

      <div style="margin-top:1.2rem">
        <router-link to="/words" class="ui primary button">Start Practicing</router-link>
        <router-link to="/words/new" class="ui button">Add New Word</router-link>
        <router-link to="/test" class="ui button">Take a Test</router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'home'
};
</script>

<style scoped>
.home-view .lead {
  font-size: 1.05rem;
  color: #333;
}
.quotes .quote {
  margin-top: .6rem;
  padding: .6rem;
  border-left: 3px solid #ddd;
  color: #555;
  background: #fafafa;
}
</style>
