<template>
  <div class="ui container" style="margin-top: 40px; text-align: center;">
    <h1 class="ui red header">404 - Page Not Found</h1>
    <p>The page you are looking for does not exist.</p>
    <router-link to="/" class="ui button primary">Go Home</router-link>
  </div>
</template>

<script>
export default {
  name: "NotFound"
};
</script>