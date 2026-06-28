<template>

  <DashboardLayout>

    <div class="hero">

      <div>

        <h1>
          Ambil Nomor Antrian
        </h1>

        <p>
          Pilih layanan yang ingin Anda gunakan,
          kemudian sistem akan membuat nomor
          antrian secara otomatis.
        </p>

      </div>

    </div>

    <div class="container">

      <!-- Pilih Layanan -->

      <div class="card">

        <h2>

          Pilih Layanan

        </h2>

        <div class="service-grid">

          <div

            v-for="service in serviceStore.services"

            :key="service.id"

            class="service-card"

            :class="{

              active:selectedService?.id===service.id

            }"

            @click="selectService(service)"

          >

            <i class="fas fa-building"></i>

            <h3>

              {{ service.name }}

            </h3>

            <p>

              Estimasi

              {{ service.estimatedTime }}

              menit

            </p>

          </div>

        </div>

      </div>

      <!-- Ringkasan -->

      <div
        class="card summary"
        v-if="selectedService"
      >

        <h2>

          Ringkasan

        </h2>

        <div class="summary-item">

          <span>Layanan</span>

          <strong>

            {{ selectedService.name }}

          </strong>

        </div>

        <div class="summary-item">

          <span>Estimasi</span>

          <strong>

            {{ selectedService.estimatedTime }}

            menit

          </strong>

        </div>

        <div class="summary-item">

          <span>Nomor Berikutnya</span>

          <strong>

            {{ generatedNumber }}

          </strong>

        </div>

        <button

          class="btn-create"

          @click="takeQueue"

        >

          <i class="fas fa-ticket-alt"></i>

          Ambil Nomor

        </button>

      </div>

    </div>

    <!-- Hasil -->

    <div

      class="result-card"

      v-if="createdQueue"

    >

      <h2>

        Nomor Antrian Berhasil Dibuat

      </h2>

      <div class="ticket-number">

        {{ createdQueue.queueNumber }}

      </div>

      <p>

        {{ createdQueue.serviceName }}

      </p>

      <span class="status">

        {{ createdQueue.status }}

      </span>

      <RouterLink

        to="/queue/history"

        class="history-btn"

      >

        Lihat Riwayat

      </RouterLink>

    </div>

  </DashboardLayout>

</template>

<script setup>

import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'

import DashboardLayout from '../layouts/DashboardLayout.vue'

import { useAuthStore } from '../stores/authStore'
import { useQueueStore } from '../stores/queueStore'
import { useServiceStore } from '../stores/serviceStore'
import { useToastStore } from '../stores/toastStore'

const auth = useAuthStore()

const queueStore =
useQueueStore()

const serviceStore =
useServiceStore()

const toast =
useToastStore()

const selectedService =
ref(null)

const createdQueue =
ref(null)

onMounted(async()=>{

  await serviceStore.fetchServices()

  await queueStore.fetchQueues()

})

const selectService = (service)=>{

  selectedService.value =
  service

}

const generatedNumber =
computed(()=>{

  const total =
  queueStore.queues.length + 1

  return 'A' +
  String(total)
  .padStart(3,'0')

})

const takeQueue = async()=>{

  if(!selectedService.value){

    toast.error(
      'Pilih layanan terlebih dahulu'
    )

    return

  }

  const queue = {

    userId:
    auth.user.id,

    userName:
    auth.user.name,

    serviceId:
    selectedService.value.id,

    serviceName:
    selectedService.value.name,

    queueNumber:
    generatedNumber.value,

    status:
    'Menunggu',

    estimatedTime:
    selectedService.value.estimatedTime,

    date:
    new Date()
    .toLocaleDateString('id-ID')

  }

  try{

    await queueStore.addQueue(queue)

    createdQueue.value =
    queue

    toast.success(
      'Nomor antrian berhasil dibuat'
    )

  }

  catch(error){

    console.error(error)

    toast.error(
      'Terjadi kesalahan'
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

  max-width:650px;

  line-height:1.7;

  opacity:.95;

}

.container{

  display:grid;

  grid-template-columns:
  2fr 1fr;

  gap:25px;

}

.card{

  background:white;

  border-radius:20px;

  padding:25px;

  box-shadow:
  0 10px 30px rgba(0,0,0,.08);

}

.card h2{

  margin-bottom:25px;

  color:#1e293b;

}

.service-grid{

  display:grid;

  grid-template-columns:
  repeat(auto-fill,minmax(220px,1fr));

  gap:20px;

}

.service-card{

  padding:25px;

  border:2px solid #e2e8f0;

  border-radius:18px;

  text-align:center;

  cursor:pointer;

  transition:.3s;

  background:#fff;

}

.service-card:hover{

  transform:translateY(-6px);

  box-shadow:
  0 12px 25px rgba(0,0,0,.12);

}

.service-card.active{

  background:
  linear-gradient(
    135deg,
    #2563eb,
    #3b82f6
  );

  color:white;

  border-color:#2563eb;

}

.service-card i{

  font-size:42px;

  margin-bottom:15px;

}

.service-card h3{

  margin-bottom:10px;

}

.summary{

  height:max-content;

}

.summary-item{

  display:flex;

  justify-content:space-between;

  margin-bottom:18px;

  padding-bottom:12px;

  border-bottom:1px solid #e2e8f0;

}

.btn-create{

  width:100%;

  margin-top:25px;

  padding:15px;

  border:none;

  border-radius:14px;

  cursor:pointer;

  font-size:16px;

  font-weight:700;

  color:white;

  background:
  linear-gradient(
    135deg,
    #2563eb,
    #06b6d4
  );

  transition:.3s;

}

.btn-create:hover{

  transform:translateY(-3px);

  box-shadow:
  0 12px 25px rgba(37,99,235,.25);

}

.result-card{

  margin-top:35px;

  background:white;

  border-radius:22px;

  text-align:center;

  padding:40px;

  box-shadow:
  0 15px 40px rgba(0,0,0,.08);

}

.ticket-number{

  font-size:70px;

  font-weight:800;

  color:#2563eb;

  margin:25px 0;

}

.status{

  display:inline-block;

  margin-top:20px;

  padding:10px 25px;

  border-radius:50px;

  background:#fef3c7;

  color:#92400e;

  font-weight:700;

}

.history-btn{

  display:inline-block;

  margin-top:30px;

  padding:14px 25px;

  border-radius:12px;

  text-decoration:none;

  background:#2563eb;

  color:white;

  font-weight:600;

  transition:.3s;

}

.history-btn:hover{

  background:#1d4ed8;

}

@media(max-width:992px){

  .container{

    grid-template-columns:1fr;

  }

}

@media(max-width:768px){

  .hero{

    text-align:center;

  }

  .hero h1{

    font-size:28px;

  }

  .service-grid{

    grid-template-columns:1fr;

  }

}

</style>