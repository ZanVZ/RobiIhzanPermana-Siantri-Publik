<template>

  <DashboardLayout>

    <!-- Hero -->

    <section class="hero">

      <div>

        <h1>
          Riwayat Antrian
        </h1>

        <p>
          Lihat seluruh riwayat antrian yang pernah Anda ambil.
        </p>

      </div>

      <button
        class="export-btn"
        @click="
          exportCsv(
            filteredQueues,
            'riwayat-antrian'
          )
        "
      >

        <i class="fas fa-file-csv"></i>

        Export CSV

      </button>

    </section>

    <!-- Filter -->

    <section class="card">

      <div class="filter-grid">

        <input

          v-model="search"

          placeholder="Cari nomor atau layanan..."

        >

        <select
          v-model="status"
        >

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

    </section>

    <!-- Table -->

    <section class="card">

      <EmptyState

        v-if="filteredQueues.length===0"

      />

      <table
        v-else
      >

        <thead>

          <tr>

            <th>Nomor</th>

            <th>Layanan</th>

            <th>Status</th>

            <th>Estimasi</th>

            <th>Tanggal</th>

            <th>Aksi</th>

          </tr>

        </thead>

        <tbody>

          <tr

            v-for="queue in paginatedQueues"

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

                class="badge"

                :class="badgeClass(queue.status)"

              >

                {{ queue.status }}

              </span>

            </td>

            <td>

              {{ queue.estimatedTime }}

              menit

            </td>

            <td>

              {{ queue.date }}

            </td>

            <td>

              <button

                class="detail-btn"

                @click="openDetail(queue)"

              >

                Detail

              </button>

            </td>

          </tr>

        </tbody>

      </table>

      <Pagination

        v-if="filteredQueues.length"

        :total-items="filteredQueues.length"

        :items-per-page="pageSize"

        v-model="page"

      />

    </section>

    <!-- Detail -->

    <Modal
      :show="showModal"
    >

      <h2>

        Detail Antrian

      </h2>

      <br>

      <div
        v-if="selectedQueue"
      >

        <p>

          <strong>Nomor :</strong>

          {{ selectedQueue.queueNumber }}

        </p>

        <p>

          <strong>Layanan :</strong>

          {{ selectedQueue.serviceName }}

        </p>

        <p>

          <strong>Status :</strong>

          {{ selectedQueue.status }}

        </p>

        <p>

          <strong>Estimasi :</strong>

          {{ selectedQueue.estimatedTime }}

          menit

        </p>

        <p>

          <strong>Tanggal :</strong>

          {{ selectedQueue.date }}

        </p>

      </div>

      <br>

      <button

        class="close-btn"

        @click="showModal=false"

      >

        Tutup

      </button>

    </Modal>

  </DashboardLayout>

</template>

<script setup>

import {
  ref,
  computed,
  onMounted
} from 'vue'

import DashboardLayout
from '../layouts/DashboardLayout.vue'

import EmptyState
from '../components/EmptyState.vue'

import Modal
from '../components/Modal.vue'

import Pagination
from '../components/Pagination.vue'

import { useQueueStore }
from '../stores/queueStore'

import { useAuthStore }
from '../stores/authStore'

import { useExportCsv }
from '../composables/useExportCsv'

const queueStore =
useQueueStore()

const auth =
useAuthStore()

const { exportCsv } =
useExportCsv()

const search =
ref('')

const status =
ref('')

const page =
ref(1)

const pageSize =
5

const showModal =
ref(false)

const selectedQueue =
ref(null)

onMounted(async()=>{

  await queueStore.fetchQueues()

})

const filteredQueues =
computed(()=>{

  return queueStore.queues

    .filter(queue=>

      queue.userId===auth.user.id

    )

    .filter(queue=>{

      const keyword =

        search.value
        .toLowerCase()

      const matchSearch =

        queue.queueNumber
        .toLowerCase()
        .includes(keyword)

        ||

        queue.serviceName
        .toLowerCase()
        .includes(keyword)

      const matchStatus =

        !status.value ||

        queue.status===status.value

      return (

        matchSearch &&
        matchStatus

      )

    })

})

const paginatedQueues =
computed(()=>{

  const start =

    (page.value-1)
    * pageSize

  return filteredQueues.value.slice(

    start,

    start+pageSize

  )

})

const openDetail = (queue)=>{

  selectedQueue.value =
  queue

  showModal.value = true

}

const badgeClass = (status)=>{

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

.hero{

  display:flex;
  justify-content:space-between;
  align-items:center;

  padding:30px;

  margin-bottom:25px;

  border-radius:22px;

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

.export-btn{

  border:none;

  padding:14px 22px;

  border-radius:12px;

  background:white;

  color:#2563eb;

  cursor:pointer;

  font-weight:700;

  transition:.3s;

}

.export-btn:hover{

  transform:translateY(-3px);

}

.card{

  background:white;

  border-radius:20px;

  padding:25px;

  margin-bottom:25px;

  box-shadow:
  0 10px 25px rgba(0,0,0,.08);

}

.filter-grid{

  display:grid;

  grid-template-columns:
  2fr 1fr;

  gap:20px;

}

.filter-grid input,
.filter-grid select{

  width:100%;

  padding:14px;

  border:1px solid #dbe4ee;

  border-radius:12px;

  outline:none;

  transition:.3s;

}

.filter-grid input:focus,
.filter-grid select:focus{

  border-color:#2563eb;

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

.detail-btn{

  border:none;

  padding:10px 18px;

  border-radius:10px;

  cursor:pointer;

  background:#2563eb;

  color:white;

  transition:.3s;

}

.detail-btn:hover{

  background:#1d4ed8;

}

.close-btn{

  width:100%;

  border:none;

  padding:14px;

  border-radius:12px;

  cursor:pointer;

  background:#ef4444;

  color:white;

  font-weight:600;

}

.close-btn:hover{

  background:#dc2626;

}

@media(max-width:900px){

  .hero{

    flex-direction:column;

    gap:20px;

    text-align:center;

  }

  .filter-grid{

    grid-template-columns:1fr;

  }

}

@media(max-width:768px){

  .card{

    overflow-x:auto;

  }

  table{

    min-width:700px;

  }

}

</style>