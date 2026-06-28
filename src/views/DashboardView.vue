<template>

  <DashboardLayout>

    <!-- Hero -->

    <section class="hero">

      <div>

        <h1>
          Selamat Datang,
          {{ auth.user?.name || 'Pengguna' }}
          👋
        </h1>

        <p>
          Kelola antrian layanan publik dengan mudah,
          cepat, dan transparan melalui SiAntri Publik.
        </p>

      </div>

      <RouterLink
        to="/queue/create"
        class="hero-btn"
      >
        <i class="fas fa-ticket-alt"></i>
        Ambil Nomor Antrian
      </RouterLink>

    </section>

    <!-- Statistik -->

    <section class="stats-grid">

      <StatCard
        title="Antrian Aktif"
        :value="activeQueue"
        icon="fas fa-ticket-alt"
      />

      <StatCard
        title="Menunggu"
        :value="waitingQueue"
        icon="fas fa-hourglass-half"
      />

      <StatCard
        title="Estimasi"
        :value="estimatedTime + ' Menit'"
        icon="fas fa-clock"
      />

      <StatCard
        title="Riwayat"
        :value="historyCount"
        icon="fas fa-history"
      />

    </section>

    <!-- Konten -->

    <div class="dashboard-grid">

      <!-- Kartu Antrian -->

      <div class="card queue-card">

        <div class="card-header">

          <h2>

            <i class="fas fa-ticket-alt"></i>

            Antrian Aktif

          </h2>

        </div>

        <div
          v-if="currentQueue"
          class="queue-content"
        >

          <div class="queue-number">

            {{ currentQueue.queueNumber }}

          </div>

          <div class="service-name">

            {{ currentQueue.serviceName }}

          </div>

          <span
            class="status"
            :class="statusClass"
          >

            {{ currentQueue.status }}

          </span>

          <div class="progress">

            <div
              class="progress-bar"
              :style="{
                width: progress + '%'
              }"
            ></div>

          </div>

          <div class="queue-info">

            <div>

              <strong>Posisi</strong>

              <p>
                {{ queuePosition }}
              </p>

            </div>

            <div>

              <strong>Estimasi</strong>

              <p>

                {{ estimatedTime }}

                menit

              </p>

            </div>

          </div>

        </div>

        <EmptyState
          v-else
        />

      </div>

      <!-- Quick Action -->

      <div class="card">

        <div class="card-header">

          <h2>

            <i class="fas fa-bolt"></i>

            Menu Cepat

          </h2>

        </div>

        <div class="action-grid">

          <RouterLink
            to="/queue/create"
            class="action-btn"
          >

            <i
              class="fas fa-plus-circle"
            ></i>

            Ambil Nomor

          </RouterLink>

          <RouterLink
            to="/queue/history"
            class="action-btn"
          >

            <i
              class="fas fa-history"
            ></i>

            Riwayat

          </RouterLink>

          <RouterLink
            to="/profile"
            class="action-btn"
          >

            <i
              class="fas fa-user"
            ></i>

            Profil

          </RouterLink>

        </div>

      </div>

    </div>

    <!-- Riwayat -->

    <section class="card history-card">

      <div class="card-header">

        <h2>

          <i class="fas fa-list"></i>

          Riwayat Terbaru

        </h2>

      </div>

      <table
        v-if="recentQueues.length"
      >

        <thead>

          <tr>

            <th>Nomor</th>

            <th>Layanan</th>

            <th>Status</th>

            <th>Tanggal</th>

          </tr>

        </thead>

        <tbody>

          <tr
            v-for="queue in recentQueues"
            :key="queue.id"
          >

            <td>

              {{ queue.queueNumber }}

            </td>

            <td>

              {{ queue.serviceName }}

            </td>

            <td>

              <span
                class="status"
              >

                {{ queue.status }}

              </span>

            </td>

            <td>

              {{ queue.date }}

            </td>

          </tr>

        </tbody>

      </table>

      <EmptyState
        v-else
      />

    </section>

  </DashboardLayout>

</template>

<script setup>

import { computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'

import DashboardLayout from '../layouts/DashboardLayout.vue'
import StatCard from '../components/StatCard.vue'
import EmptyState from '../components/EmptyState.vue'

import { useAuthStore } from '../stores/authStore'
import { useQueueStore } from '../stores/queueStore'

const auth = useAuthStore()
const queueStore = useQueueStore()

onMounted(async () => {

  await queueStore.fetchQueues()

})

const myQueues = computed(() => {

  if (!auth.user) return []

  return queueStore.queues.filter(

    queue =>

      queue.userId === auth.user.id

  )

})

const currentQueue = computed(() => {

  return myQueues.value.find(

    queue =>

      queue.status !== 'Selesai'

  )

})

const recentQueues = computed(() => {

  return [...myQueues.value]

    .reverse()

    .slice(0, 5)

})

const historyCount = computed(() => {

  return myQueues.value.length

})

const activeQueue = computed(() => {

  return myQueues.value.filter(

    queue =>

      queue.status !== 'Selesai'

  ).length

})

const waitingQueue = computed(() => {

  return queueStore.queues.filter(

    queue =>

      queue.status === 'Menunggu'

  ).length

})

const queuePosition = computed(() => {

  if (!currentQueue.value)

    return 0

  return queueStore.queues.filter(

    queue =>

      queue.status === 'Menunggu'

  ).findIndex(

    queue =>

      queue.id === currentQueue.value.id

  ) + 1

})

const estimatedTime = computed(() => {

  return queuePosition.value * 10

})

const progress = computed(() => {

  if (!currentQueue.value)

    return 0

  switch (

    currentQueue.value.status

  ) {

    case 'Menunggu':

      return 30

    case 'Dipanggil':

      return 60

    case 'Sedang Dilayani':

      return 90

    case 'Selesai':

      return 100

    default:

      return 0

  }

})

const statusClass = computed(() => {

  if (!currentQueue.value)

    return ''

  switch (

    currentQueue.value.status

  ) {

    case 'Menunggu':

      return 'waiting'

    case 'Dipanggil':

      return 'called'

    case 'Sedang Dilayani':

      return 'serving'

    case 'Selesai':

      return 'done'

    default:

      return ''

  }

})

</script>

<style scoped>

.hero{

  display:flex;
  justify-content:space-between;
  align-items:center;

  padding:35px;

  margin-bottom:30px;

  border-radius:24px;

  background:
  linear-gradient(
    135deg,
    #2563eb,
    #3b82f6,
    #0ea5e9
  );

  color:white;

  box-shadow:
  0 20px 40px rgba(37,99,235,.25);

}

.hero h1{

  font-size:34px;

  margin-bottom:10px;

}

.hero p{

  opacity:.95;

  max-width:600px;

  line-height:1.7;

}

.hero-btn{

  background:white;

  color:#2563eb;

  padding:14px 24px;

  border-radius:14px;

  text-decoration:none;

  font-weight:700;

  transition:.3s;

}

.hero-btn:hover{

  transform:translateY(-4px);

  box-shadow:
  0 12px 24px rgba(0,0,0,.18);

}

.stats-grid{

  display:grid;

  grid-template-columns:
  repeat(4,1fr);

  gap:20px;

  margin-bottom:25px;

}

.dashboard-grid{

  display:grid;

  grid-template-columns:
  2fr 1fr;

  gap:25px;

  margin-bottom:25px;

}

.card{

  background:white;

  border-radius:20px;

  padding:25px;

  box-shadow:
  0 10px 25px rgba(15,23,42,.08);

}

.card-header{

  display:flex;

  justify-content:space-between;

  align-items:center;

  margin-bottom:20px;

}

.card-header h2{

  font-size:20px;

  color:#1e293b;

}

.queue-content{

  text-align:center;

}

.queue-number{

  font-size:60px;

  font-weight:800;

  color:#2563eb;

  margin:20px 0;

}

.service-name{

  font-size:22px;

  font-weight:600;

  margin-bottom:18px;

}

.status{

  display:inline-block;

  padding:8px 18px;

  border-radius:50px;

  font-weight:700;

  margin-bottom:20px;

}

.waiting{

  background:#fef3c7;

  color:#92400e;

}

.called{

  background:#dbeafe;

  color:#1d4ed8;

}

.serving{

  background:#dcfce7;

  color:#166534;

}

.done{

  background:#e2e8f0;

  color:#334155;

}

.progress{

  width:100%;

  height:12px;

  background:#e5e7eb;

  border-radius:20px;

  overflow:hidden;

  margin:25px 0;

}

.progress-bar{

  height:100%;

  background:
  linear-gradient(
    90deg,
    #2563eb,
    #06b6d4
  );

  transition:.4s;

}

.queue-info{

  display:flex;

  justify-content:space-around;

  margin-top:20px;

}

.queue-info strong{

  color:#1e293b;

}

.queue-info p{

  margin-top:5px;

  color:#64748b;

}

.action-grid{

  display:grid;

  gap:15px;

}

.action-btn{

  display:flex;

  align-items:center;

  justify-content:center;

  gap:12px;

  padding:18px;

  border-radius:14px;

  background:#2563eb;

  color:white;

  text-decoration:none;

  font-weight:600;

  transition:.3s;

}

.action-btn:hover{

  background:#1d4ed8;

  transform:translateY(-3px);

}

.history-card table{

  width:100%;

  border-collapse:collapse;

}

.history-card th{

  background:#f8fafc;

}

.history-card th,
.history-card td{

  padding:16px;

  text-align:left;

  border-bottom:1px solid #e2e8f0;

}

.history-card tbody tr:hover{

  background:#f8fafc;

}

@media(max-width:992px){

  .stats-grid{

    grid-template-columns:
    repeat(2,1fr);

  }

  .dashboard-grid{

    grid-template-columns:1fr;

  }

}

@media(max-width:768px){

  .hero{

    flex-direction:column;

    text-align:center;

    gap:25px;

  }

  .stats-grid{

    grid-template-columns:1fr;

  }

  .queue-info{

    flex-direction:column;

    gap:15px;

  }

}

</style>