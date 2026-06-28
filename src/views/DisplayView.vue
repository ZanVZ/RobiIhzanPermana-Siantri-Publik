<template>

  <div class="display">

    <div class="header">

      <h1>SIANTRI PUBLIK</h1>

      <p>
        Sistem Antrian Layanan Publik
      </p>

    </div>

    <div class="current">

      <h2>
        NOMOR YANG DIPANGGIL
      </h2>

      <div class="number">

        {{ currentQueue?.queueNumber || '-' }}

      </div>

      <h3>

        {{ currentQueue?.userName || 'Belum Ada Antrian' }}

      </h3>

      <p>

        {{ currentQueue?.serviceName || '-' }}

      </p>

    </div>

    <div class="next">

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

        </tbody>

      </table>

    </div>

    <div class="clock">

      {{ time }}

    </div>

  </div>

</template>

<script setup>

import {

  ref,

  computed,

  onMounted,

  onUnmounted

} from 'vue'

import { useQueueStore }

from '../stores/queueStore'

const queueStore = useQueueStore()

const time = ref('')

let timer = null

let refresh = null

const updateClock = () => {

  time.value = new Date().toLocaleTimeString(

    'id-ID'

  )

}

onMounted(async () => {

  await queueStore.fetchQueues()

  updateClock()

  timer = setInterval(

    updateClock,

    1000

  )

  refresh = setInterval(async () => {

    await queueStore.fetchQueues()

  }, 2000)

})

onUnmounted(() => {

  clearInterval(timer)

  clearInterval(refresh)

})

const currentQueue = computed(() => {

  return queueStore.queues.find(

    queue =>

      queue.status === 'Dipanggil' ||

      queue.status === 'Sedang Dilayani'

  )

})

const nextQueues = computed(() => {

  return queueStore.queues

    .filter(

      queue =>

        queue.status === 'Menunggu'

    )

    .slice(0, 5)

})

</script>

<style scoped>

.display{

  min-height:100vh;

  background:#0f172a;

  color:white;

  padding:40px;

}

.header{

  text-align:center;

  margin-bottom:40px;

}

.header h1{

  font-size:48px;

}

.current{

  text-align:center;

  margin-bottom:50px;

}

.number{

  font-size:120px;

  font-weight:bold;

  color:#38bdf8;

}

.current h3{

  font-size:34px;

}

.current p{

  font-size:22px;

}

.next{

  background:white;

  color:#111827;

  border-radius:20px;

  padding:25px;

}

table{

  width:100%;

  border-collapse:collapse;

}

th,

td{

  padding:15px;

  border-bottom:1px solid #ddd;

}

.clock{

  text-align:center;

  margin-top:40px;

  font-size:40px;

  font-weight:bold;

}

</style>