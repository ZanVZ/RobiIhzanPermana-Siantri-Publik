<template>

  <AdminLayout>

    <h1 class="page-title">
      Dashboard Admin
    </h1>

    <p class="subtitle">
      Ringkasan statistik sistem SiAntri Publik
    </p>

    <div class="cards">

      <DashboardCard
        title="Total User"
        :value="userCount"
        icon="fas fa-users"
      />

      <DashboardCard
        title="Total Petugas"
        :value="officerCount"
        icon="fas fa-user-tie"
      />

      <DashboardCard
        title="Total Layanan"
        :value="serviceCount"
        icon="fas fa-building"
      />

      <DashboardCard
        title="Total Antrian"
        :value="queueCount"
        icon="fas fa-ticket-alt"
      />

    </div>

    <div class="quick-actions">

      <RouterLink
        to="/admin/users"
        class="action-card"
      >
        <i class="fas fa-users"></i>
        <span>Kelola Pengguna</span>
      </RouterLink>

      <RouterLink
        to="/admin/officers"
        class="action-card"
      >
        <i class="fas fa-user-tie"></i>
        <span>Kelola Petugas</span>
      </RouterLink>

      <RouterLink
        to="/admin/services"
        class="action-card"
      >
        <i class="fas fa-building"></i>
        <span>Kelola Layanan</span>
      </RouterLink>

      <RouterLink
        to="/admin/queues"
        class="action-card"
      >
        <i class="fas fa-ticket-alt"></i>
        <span>Kelola Antrian</span>
      </RouterLink>

    </div>

    <div class="charts">

      <QueueChart
        :queues="queueStore.queues"
      />

      <StatusPieChart
        :queues="queueStore.queues"
      />

    </div>

    <br>

   <ServiceBarChart
  :queues="queueStore.queues"
/>

<RecentQueueTable
  :queues="queueStore.queues"
/>
  </AdminLayout>

</template>

<script setup>

import {
  computed,
  onMounted
} from 'vue'

import AdminLayout from '../layouts/AdminLayout.vue'

import DashboardCard from '../components/DashboardCard.vue'
import QueueChart from '../components/QueueChart.vue'
import StatusPieChart from '../components/StatusPieChart.vue'
import ServiceBarChart from '../components/ServiceBarChart.vue'

import { useUserStore } from '../stores/userStore'
import { useOfficerStore } from '../stores/officerStore'
import { useServiceStore } from '../stores/serviceStore'
import { useQueueStore } from '../stores/queueStore'

import RecentQueueTable from '../components/RecentQueueTable.vue'

const userStore = useUserStore()
const officerStore = useOfficerStore()
const serviceStore = useServiceStore()
const queueStore = useQueueStore()

onMounted(async () => {

  await Promise.all([

    userStore.fetchUsers(),

    officerStore.fetchOfficers(),

    serviceStore.fetchServices(),

    queueStore.fetchQueues()

  ])

})

const userCount = computed(
  () => userStore.users.length
)

const officerCount = computed(
  () => officerStore.officers.length
)

const serviceCount = computed(
  () => serviceStore.services.length
)

const queueCount = computed(
  () => queueStore.queues.length
)

</script>

<style scoped>

.page-title{

  font-size:34px;

  color:#1e293b;

  margin-bottom:8px;

}

.subtitle{

  color:#64748b;

  margin-bottom:30px;

}

.cards{

  display:grid;

  grid-template-columns:repeat(4,1fr);

  gap:20px;

  margin-bottom:30px;

}

.quick-actions{

  display:grid;

  grid-template-columns:repeat(auto-fit,minmax(220px,1fr));

  gap:20px;

  margin-bottom:30px;

}

.action-card{

  background:white;

  border-radius:18px;

  padding:25px;

  text-decoration:none;

  color:#1e293b;

  display:flex;

  flex-direction:column;

  align-items:center;

  gap:15px;

  box-shadow:0 12px 30px rgba(0,0,0,.08);

  transition:.3s;

}

.action-card:hover{

  transform:translateY(-6px);

  box-shadow:0 18px 40px rgba(37,99,235,.18);

}

.action-card i{

  font-size:34px;

  color:#2563eb;

}

.action-card span{

  font-size:17px;

  font-weight:600;

}

.charts{

  display:grid;

  grid-template-columns:1fr 1fr;

  gap:25px;

  margin-bottom:30px;

}

@media(max-width:992px){

  .cards{

    grid-template-columns:repeat(2,1fr);

  }

  .charts{

    grid-template-columns:1fr;

  }

}

@media(max-width:768px){

  .cards{

    grid-template-columns:1fr;

  }

}

</style>