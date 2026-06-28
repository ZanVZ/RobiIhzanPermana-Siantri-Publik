<template>

  <aside class="sidebar">

    <div class="logo">
      SiAntri Publik
    </div>

    <div class="menu">

      <!-- USER -->

      <template v-if="user?.role === 'user'">

        <RouterLink to="/dashboard">
          Dashboard
        </RouterLink>

        <RouterLink to="/queue/create">
          Ambil Antrian
        </RouterLink>

        <RouterLink to="/queue/history">
          Riwayat Antrian
        </RouterLink>

        <RouterLink to="/profile">
          Profil
        </RouterLink>

      </template>

      <!-- PETUGAS -->

      <template v-else-if="user?.role === 'officer'">

        <RouterLink to="/officer/dashboard">
          Dashboard Petugas
        </RouterLink>

        <RouterLink to="/officer/queue">
          Kelola Antrian
        </RouterLink>

      </template>

      <!-- ADMIN -->

      <template v-else-if="user?.role === 'admin'">

        <RouterLink to="/admin/dashboard">
          Dashboard Admin
        </RouterLink>

        <RouterLink to="/admin/users">
          Kelola Pengguna
        </RouterLink>

        <RouterLink to="/admin/officers">
          Kelola Petugas
        </RouterLink>

        <RouterLink to="/admin/services">
          Kelola Layanan
        </RouterLink>

        <RouterLink to="/admin/queues">
          Kelola Antrian
        </RouterLink>

        <RouterLink to="/admin/reports">
          Laporan
        </RouterLink>

      </template>

      <button
        class="logout-btn"
        @click="logout"
      >
        Logout
      </button>

    </div>

  </aside>

</template>

<script setup>

import { useRouter } from 'vue-router'

const router = useRouter()

const user = JSON.parse(
  localStorage.getItem('user')
)

const logout = () => {

  localStorage.removeItem('user')

  router.push('/login')

}

</script>

<style scoped>

.sidebar{
  width:260px;
  min-height:100vh;
  background:linear-gradient(
    180deg,
    #2563eb,
    #1d4ed8
  );
  color:white;
  padding:25px;
}

.logo{
  font-size:24px;
  font-weight:700;
  margin-bottom:40px;
  text-align:center;
}

.menu{
  display:flex;
  flex-direction:column;
  gap:12px;
}

.menu a{
  color:white;
  text-decoration:none;
  padding:12px 15px;
  border-radius:10px;
  transition:.3s;
}

.menu a:hover{
  background:rgba(255,255,255,.15);
}

.router-link-active{
  background:rgba(255,255,255,.2);
}

.logout-btn{
  margin-top:auto;
  border:none;
  padding:12px;
  border-radius:10px;
  background:#dc2626;
  color:white;
  cursor:pointer;
  font-weight:600;
  transition:.3s;
}

.logout-btn:hover{
  background:#b91c1c;
}

</style>