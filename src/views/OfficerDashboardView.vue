<template>

  <OfficerLayout>

    <section class="hero">

      <div>

        <h1>

          Dashboard Petugas

        </h1>

        <p>

          Kelola antrian yang sedang menunggu dan panggil nomor berikutnya.

        </p>

      </div>

    </section>

    <div class="stats">

      <StatCard
        title="Total Antrian"
        :value="totalQueue"
        icon="fas fa-ticket-alt"
      />

      <StatCard
        title="Menunggu"
        :value="waitingQueue"
        icon="fas fa-hourglass-half"
      />

      <StatCard
        title="Sedang Dilayani"
        :value="servingQueue"
        icon="fas fa-user-check"
      />

      <StatCard
        title="Selesai"
        :value="doneQueue"
        icon="fas fa-check-circle"
      />

    </div>

    <div class="current-queue">

  <div class="current-card">

    <h3>Antrian Aktif</h3>

    <div class="queue-number">

      {{ currentQueue?.queueNumber || '-' }}

    </div>
    <div class="next-queue">

  <h2>
    Antrian Berikutnya
  </h2>

  <table>

    <thead>

      <tr>

        <th>Nomor</th>

        <th>Nama</th>

        <th>Layanan</th>

      </tr>

    </thead>

    <tbody>

      <tr
        v-for="queue in nextQueues"
        :key="queue.id"
      >

        <td>
          {{ queue.queueNumber }}
        </td>

        <td>
          {{ queue.userName }}
        </td>

        <td>
          {{ queue.serviceName }}
        </td>

      </tr>

      <tr
        v-if="nextQueues.length===0"
      >

        <td
          colspan="3"
          style="text-align:center"
        >

          Tidak ada antrian menunggu

        </td>

      </tr>

    </tbody>

  </table>

</div>

    <p>

      {{ currentQueue?.userName || 'Belum ada antrian' }}

    </p>

    <span
      class="badge serving"
      v-if="currentQueue"
    >

      {{ currentQueue.status }}

    </span>

  </div>

</div>
<div class="current-section">

  <div class="current-card">

    <h2>Antrian Sedang Dilayani</h2>

    <div v-if="currentQueue">

      <h1>{{ currentQueue.queueNumber }}</h1>

      <h3>{{ currentQueue.userName }}</h3>

      <p>{{ currentQueue.serviceName }}</p>

    </div>

    <div v-else>

      <h2>Tidak ada antrian</h2>

    </div>

  </div>

  <div class="next-card">

    <h2>5 Antrian Berikutnya</h2>

    <ul>

      <li
        v-for="queue in nextQueues"
        :key="queue.id"
      >

        <strong>{{ queue.queueNumber }}</strong>

        -

        {{ queue.userName }}

      </li>

    </ul>

  </div>

</div>

    <div class="card">

      <div class="card-header">

        <h2>

          Daftar Antrian

        </h2>

      </div>

      <table>

        <thead>

          <tr>

            <th>Nomor</th>

            <th>Nama</th>

            <th>Layanan</th>

            <th>Status</th>

            <th>Aksi</th>

          </tr>

        </thead>

        <tbody>

          <tr

            v-for="queue in queueStore.queues"

            :key="queue.id"

          >

            <td>

              {{ queue.queueNumber }}

            </td>

            <td>

              {{ queue.userName }}

            </td>

            <td>

              {{ queue.serviceName }}

            </td>

            <td>

              <span
                class="badge"
                :class="badgeClass(queue.status)"
              >

                {{ queue.status }}

              </span>

            </td>

            <td>

             <button
  v-if="queue.status==='Menunggu'"
  class="btn btn-primary"
  @click="callQueue(queue.id)"
>
  Panggil
</button>

<button
  v-if="queue.status==='Dipanggil'"
  class="btn btn-success"
  @click="startQueue(queue.id)"
>
  Layani
</button>

<button
  v-if="queue.status==='Sedang Dilayani'"
  class="btn btn-danger"
  @click="finishQueue(queue.id)"
>
  Selesai
</button>

            </td>

          </tr>

        </tbody>

      </table>

    </div>

  </OfficerLayout>

</template>

<script setup>

import {
  computed,
  onMounted
} from 'vue'

import OfficerLayout
from '../layouts/OfficerLayout.vue'

import StatCard
from '../components/StatCard.vue'

import { useQueueStore }
from '../stores/queueStore'

import { useToastStore }
from '../stores/toastStore'

import { useSpeech }

from '../composables/useSpeech'

const queueStore = useQueueStore()

const toast = useToastStore()

onMounted(async () => {

  await queueStore.fetchQueues()

})

const { speak } =
useSpeech()

const totalQueue = computed(() => {

  return queueStore.queues.length

})

const waitingQueue = computed(() => {

  return queueStore.queues.filter(

    queue => queue.status === 'Menunggu'

  ).length

})

const servingQueue = computed(() => {

  return queueStore.queues.filter(

    queue => queue.status === 'Sedang Dilayani'

  ).length

})

const doneQueue = computed(() => {

  return queueStore.queues.filter(

    queue => queue.status === 'Selesai'

  ).length

})

const currentQueue = computed(() => {

  return queueStore.queues.find(

    queue => queue.status === 'Sedang Dilayani'

  )

})

const nextQueues = computed(() => {

  return queueStore.queues

    .filter(

      queue => queue.status === 'Menunggu'

    )

    .slice(0, 5)

})

const badgeClass = (status) => {

  switch (status) {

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

}

const callQueue = async (id) => {

  try {

    const queue = queueStore.queues.find(

      item => item.id === id

    )

    await queueStore.callNextQueue(id)

    speak(queue)

    toast.success(

      'Antrian berhasil dipanggil'

    )

  }

  catch (error) {

    console.error(error)

    toast.error(

      'Gagal memanggil antrian'

    )

  }


}

const startQueue = async (id) => {

  try {

    await queueStore.startService(id)

    toast.success(
      'Pelayanan dimulai'
    )

  }

  catch (error) {

    console.error(error)

    toast.error(
      'Gagal memulai pelayanan'
    )

  }

}

const finishQueue = async (id) => {

  try {

    await queueStore.finishService(id)

    toast.success(
      'Pelayanan selesai'
    )

  }

  catch (error) {

    console.error(error)

    toast.error(
      'Gagal menyelesaikan pelayanan'
    )

  }

}

</script>

<style scoped>

.hero{

  padding:35px;

  margin-bottom:30px;

  border-radius:24px;

  color:white;

  background:
  linear-gradient(
    135deg,
    #2563eb,
    #3b82f6,
    #06b6d4
  );

  box-shadow:
  0 15px 35px rgba(37,99,235,.25);

}

.hero h1{

  font-size:34px;

  margin-bottom:10px;

}

.hero p{

  opacity:.95;

}

.stats{

  display:grid;

  grid-template-columns:
  repeat(4,1fr);

  gap:20px;

  margin-bottom:30px;

}

.card{

  background:white;

  border-radius:20px;

  padding:25px;

  box-shadow:
  0 10px 30px rgba(15,23,42,.08);

}

.card-header{

  display:flex;

  justify-content:space-between;

  align-items:center;

  margin-bottom:20px;

}

.card-header h2{

  color:#1e293b;

  font-size:22px;

}

table{

  width:100%;

  border-collapse:collapse;

}

thead{

  background:#f8fafc;

}

th{

  padding:16px;

  text-align:left;

  color:#334155;

}

td{

  padding:16px;

  border-bottom:1px solid #e2e8f0;

}

tbody tr{

  transition:.25s;

}

tbody tr:hover{

  background:#f8fafc;

}

.badge{

  display:inline-block;

  padding:8px 18px;

  border-radius:50px;

  font-size:13px;

  font-weight:700;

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

.btn{

  border:none;

  padding:10px 18px;

  border-radius:10px;

  cursor:pointer;

  color:white;

  font-weight:600;

  transition:.3s;

}

.btn-primary{

  background:#2563eb;

}

.btn-primary:hover{

  background:#1d4ed8;

}

.btn-success{

  background:#22c55e;

}

.btn-success:hover{

  background:#16a34a;

}

.btn-danger{

  background:#ef4444;

}

.btn-danger:hover{

  background:#dc2626;

}

@media(max-width:992px){

  .stats{

    grid-template-columns:
    repeat(2,1fr);

  }

}

@media(max-width:768px){

  .hero{

    text-align:center;

  }

  .hero h1{

    font-size:28px;

  }

  .stats{

    grid-template-columns:1fr;

  }

  .card{

    overflow-x:auto;

  }

  table{

    min-width:750px;

  }

}

.current-queue{

  margin-bottom:30px;

}

.current-card{

  background:linear-gradient(135deg,#2563eb,#3b82f6);

  color:white;

  border-radius:20px;

  padding:30px;

  text-align:center;

  box-shadow:0 15px 35px rgba(37,99,235,.25);

}

.queue-number{

  font-size:60px;

  font-weight:bold;

  margin:15px 0;

}

.next-queue{

  margin-bottom:30px;

  background:white;

  padding:25px;

  border-radius:20px;

  box-shadow:0 10px 30px rgba(15,23,42,.08);

}

.next-queue h2{

  margin-bottom:20px;

  color:#1e293b;

}

.current-section{

  display:grid;

  grid-template-columns:1fr 1fr;

  gap:25px;

  margin-bottom:30px;

}

.current-card,
.next-card{

  background:white;

  border-radius:20px;

  padding:30px;

  box-shadow:0 10px 30px rgba(0,0,0,.08);

}

.current-card{

  text-align:center;

}

.current-card h1{

  font-size:60px;

  color:#2563eb;

  margin:20px 0;

}

.current-card h3{

  margin-bottom:10px;

}

.next-card ul{

  list-style:none;

  padding:0;

}

.next-card li{

  padding:14px 0;

  border-bottom:1px solid #eee;

}

@media(max-width:900px){

  .current-section{

    grid-template-columns:1fr;

  }

}

</style>