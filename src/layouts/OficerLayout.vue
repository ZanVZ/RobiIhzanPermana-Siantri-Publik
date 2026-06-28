<template>

  <div class="layout">

    <aside class="sidebar">

      <div class="logo">

        SiAntri Publik

      </div>

      <RouterLink
        to="/officer/dashboard"
      >
        <i class="fas fa-home"></i>
        Dashboard
      </RouterLink>

      <RouterLink
        to="/officer/queue"
      >
        <i class="fas fa-ticket-alt"></i>
        Kelola Antrian
      </RouterLink>

      <RouterLink
        to="/profile"
      >
        <i class="fas fa-user"></i>
        Profil
      </RouterLink>

      <button
        class="logout"
        @click="logout"
      >
        <i class="fas fa-sign-out-alt"></i>
        Logout
      </button>

    </aside>

    <main class="content">

      <slot />

    </main>

  </div>

</template>

<script setup>

import { useRouter }
from 'vue-router'

const router =
useRouter()

const logout = ()=>{

  localStorage.removeItem('user')

  router.push('/login')

}

</script>

<style scoped>

.layout{

  display:flex;

  min-height:100vh;

  background:#f8fafc;

}

.sidebar{

  width:260px;

  background:#1e3a8a;

  color:white;

  padding:30px 20px;

  display:flex;

  flex-direction:column;

}

.logo{

  font-size:24px;

  font-weight:700;

  margin-bottom:40px;

  text-align:center;

}

.sidebar a{

  color:white;

  text-decoration:none;

  padding:14px;

  border-radius:10px;

  margin-bottom:10px;

  transition:.3s;

}

.sidebar a:hover,

.router-link-active{

  background:rgba(255,255,255,.15);

}

.sidebar i{

  margin-right:10px;

}

.logout{

  margin-top:auto;

  border:none;

  padding:14px;

  border-radius:10px;

  background:#ef4444;

  color:white;

  cursor:pointer;

  font-size:15px;

}

.content{

  flex:1;

  padding:30px;

}

@media(max-width:768px){

  .layout{

    flex-direction:column;

  }

  .sidebar{

    width:100%;

  }

}

</style>np run