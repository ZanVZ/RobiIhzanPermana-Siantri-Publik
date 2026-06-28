<template>

  <AdminLayout>

    <div class="header">

      <h1>

        Kelola Antrian

      </h1>

      <input
        v-model="search"
        class="search"
        placeholder="Cari nomor atau nama..."
      >

    </div>

    <br>

    <div class="card">

      <table>

        <thead>

          <tr>

            <th>Nomor</th>

            <th>Nama</th>

            <th>Layanan</th>

            <th>Status</th>

            <th>Tanggal</th>

          </tr>

        </thead>

        <tbody>

          <tr
            v-for="queue in filteredQueues"
            :key="queue.id"
          >

            <td>{{ queue.queueNumber }}</td>

            <td>{{ queue.userName }}</td>

            <td>{{ queue.serviceName }}</td>

            <td>

              <span
                class="badge"
                :class="badgeClass(queue.status)"
              >

                {{ queue.status }}

              </span>

            </td>

            <td>{{ queue.date }}</td>

          </tr>

        </tbody>

      </table>

    </div>

  </AdminLayout>

</template>

<script setup>

import {
  ref,
  computed,
  onMounted
} from 'vue'

import AdminLayout
from '../layouts/AdminLayout.vue'

import { useQueueStore }
from '../stores/queueStore'

const queueStore =
useQueueStore()

const search =
ref('')

onMounted(async()=>{

  await queueStore.fetchQueues()

})

const filteredQueues =
computed(()=>{

  return queueStore.queues.filter(queue=>{

    const keyword =
    search.value.toLowerCase()

    return (

      queue.queueNumber
      ?.toString()
      .includes(keyword)

      ||

      queue.userName
      ?.toLowerCase()
      .includes(keyword)

    )

  })

})

const badgeClass=(status)=>{

  switch(status){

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

</script>

<style scoped>

.header{

  display:flex;

  justify-content:space-between;

  align-items:center;

}

.search{

  width:300px;

  padding:12px;

  border:1px solid #ddd;

  border-radius:10px;

}

.card{

  background:white;

  padding:20px;

  border-radius:18px;

  box-shadow:0 10px 25px rgba(0,0,0,.08);

}

table{

  width:100%;

  border-collapse:collapse;

}

th,
td{

  padding:16px;

  border-bottom:1px solid #e2e8f0;

}

.badge{

  padding:6px 16px;

  border-radius:30px;

  font-weight:600;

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

</style>