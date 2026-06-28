<template>
  <div class="dashboard-layout">

    <Sidebar />

    <main class="dashboard-content">
      <slot />
    </main>

  </div>
</template>

<script setup>
import Sidebar from '../components/Sidebar.vue'
</script>

<style scoped>

.dashboard-layout{
  display:flex;
  min-height:100vh;
}

.dashboard-content{
  flex:1;
  padding:30px;
  background:#f8fafc;
}

</style>