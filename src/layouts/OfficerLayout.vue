<template>
  <div class="layout">
    <aside class="sidebar">
      <h2>SiAntri Publik</h2>

      <RouterLink to="/officer/dashboard">
        Dashboard
      </RouterLink>

      <button @click="logout">
        Logout
      </button>
    </aside>

    <main class="content">
      <slot />
    </main>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const logout = () => {
  localStorage.removeItem('user')
  router.push('/login')
}
</script>

<style scoped>
.layout{
  display:flex;
  min-height:100vh;
}

.sidebar{
  width:240px;
  background:#2563eb;
  color:white;
  padding:20px;
}

.sidebar a{
  display:block;
  color:white;
  margin:15px 0;
  text-decoration:none;
}

.content{
  flex:1;
  padding:30px;
  background:#f8fafc;
}
</style>e