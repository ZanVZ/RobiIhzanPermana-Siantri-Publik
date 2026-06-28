<template>

  <OfficerLayout>

    <div class="header">

      <h1>

        Kelola Antrian

      </h1>

      <div class="actions">

        <input
          v-model="search"
          class="search"
          placeholder="Cari nomor..."
        >

        <select v-model="status">

          <option value="">
            Semua Status
          </option>

          <option>
            Menunggu
          </option>

          <option>
            Dipanggil
          </option>

          <option>
            Sedang Dilayani
          </option>

          <option>
            Selesai
          </option>

        </select>

      </div>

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

            <th>Aksi</th>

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

            <td>

              <button

                v-if="queue.status==='Menunggu'"

                class="btn btn-primary"

                @click="updateStatus(queue,'Dipanggil')"

              >

                Panggil

              </button>

              <button

                v-if="queue.status==='Dipanggil'"

                class="btn btn-success"

                @click="updateStatus(queue,'Sedang Dilayani')"

              >

                Layani

              </button>

              <button

                v-if="queue.status==='Sedang Dilayani'"

                class="btn btn-danger"

                @click="updateStatus(queue,'Selesai')"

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
  ref,
  computed,
  onMounted
} from 'vue'

import OfficerLayout
from '../layouts/OfficerLayout.vue'

import { useQueueStore }
from '../stores/queueStore'

import { useToastStore }
from '../stores/toastStore'

const queueStore =
useQueueStore()

const toast =
useToastStore()

const search =
ref('')

const status =
ref('')

onMounted(async()=>{

  await queueStore.fetchQueues()

})

const filteredQueues =
computed(()=>{

  return queueStore.queues.filter(queue=>{

    const matchSearch =

      queue.queueNumber
        ?.toString()
        .toLowerCase()
        .includes(
          search.value.toLowerCase()
        )

    const matchStatus =

      status.value==='' ||

      queue.status===status.value

    return matchSearch && matchStatus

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

const updateStatus =
async(queue,newStatus)=>{

  try{

    await queueStore.updateQueue(

      queue.id,

      {

        ...queue,

        status:newStatus

      }

    )

    toast.success(
      'Status berhasil diperbarui'
    )

    await queueStore.fetchQueues()

  }

  catch(error){

    console.error(error)

    toast.error(
      'Gagal memperbarui status'
    )

  }

}

</script>

<style scoped>

.header{

  display:flex;

  justify-content:space-between;

  align-items:center;

  gap:20px;

}

.actions{

  display:flex;

  gap:12px;

}

.search{

  width:250px;

  padding:12px;

  border:1px solid #d1d5db;

  border-radius:10px;

  outline:none;

}

select{

  padding:12px;

  border:1px solid #d1d5db;

  border-radius:10px;

  outline:none;

}

.card{

  background:white;

  border-radius:18px;

  padding:20px;

  box-shadow:
  0 8px 25px rgba(0,0,0,.08);

}

table{

  width:100%;

  border-collapse:collapse;

}

th{

  background:#f8fafc;

  padding:15px;

  text-align:left;

  color:#334155;

}

td{

  padding:15px;

  border-bottom:1px solid #e5e7eb;

}

tbody tr{

  transition:.3s;

}

tbody tr:hover{

  background:#f8fafc;

}

.badge{

  display:inline-block;

  padding:7px 16px;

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

@media(max-width:768px){

  .header{

    flex-direction:column;

    align-items:stretch;

  }

  .actions{

    flex-direction:column;

  }

  .search{

    width:100%;

  }

  .card{

    overflow-x:auto;

  }

  table{

    min-width:800px;

  }

}

</style>