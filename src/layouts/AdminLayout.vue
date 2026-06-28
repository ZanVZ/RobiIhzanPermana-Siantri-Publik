<template>

  <div class="admin-layout">

    <Sidebar />

    <main class="content">

      <slot />

    </main>

  </div>

</template>

<script setup>

import Sidebar from '../components/Sidebar.vue'

</script>

<style scoped>

.admin-layout{
  display:flex;
  min-height:100vh;
}

.content{
  flex:1;
  padding:30px;
  background:#f8fafc;
}

</style>