<template>

  <DashboardLayout>

    <section class="hero">

      <div>

        <h1>

          Profil Saya

        </h1>

        <p>

          Kelola informasi akun Anda.

        </p>

      </div>

    </section>

    <div class="profile-grid">

      <!-- Profile -->

      <div class="card profile-card">

        <div class="avatar">

          <i class="fas fa-user"></i>

        </div>

        <h2>

          {{ form.name }}

        </h2>

        <p>

          {{ form.email }}

        </p>

      </div>

      <!-- Form -->

      <div class="card">

        <h2>

          Informasi Akun

        </h2>

        <div class="form-group">

          <label>

            Nama

          </label>

          <input

            v-model="form.name"

          >

        </div>

        <div class="form-group">

          <label>

            Email

          </label>

          <input

            v-model="form.email"

          >

        </div>

        <div class="form-group">

          <label>

            Nomor HP

          </label>

          <input

            v-model="form.phone"

          >

        </div>

        <div class="form-group">

          <label>

            Password Baru

          </label>

          <input

            v-model="password"

            type="password"

          >

        </div>

        <button

          class="save-btn"

          @click="save"

        >

          Simpan Perubahan

        </button>

      </div>

    </div>

    <!-- Statistik -->

    <div class="stats">

      <StatCard

        title="Total Antrian"

        :value="totalQueue"

        icon="fas fa-ticket-alt"

      />

      <StatCard

        title="Selesai"

        :value="finishedQueue"

        icon="fas fa-check-circle"

      />

      <StatCard

        title="Menunggu"

        :value="waitingQueue"

        icon="fas fa-clock"

      />

    </div>

  </DashboardLayout>

</template>

<script setup>

import {
  ref,
  reactive,
  computed,
  onMounted
} from 'vue'

import DashboardLayout
from '../layouts/DashboardLayout.vue'

import StatCard
from '../components/StatCard.vue'

import { useAuthStore }
from '../stores/authStore'

import { useQueueStore }
from '../stores/queueStore'

import { useToastStore }
from '../stores/toastStore'


const auth =
useAuthStore()

const queueStore =
useQueueStore()

const toast =
useToastStore()

const password =
ref('')

const form =
reactive({

  id:null,

  name:'',

  email:'',

  phone:''

})

onMounted(async()=>{

  await queueStore.fetchQueues()

  if(auth.user){

    form.id =
    auth.user.id

    form.name =
    auth.user.name

    form.email =
    auth.user.email

    form.phone =
    auth.user.phone || ''

  }

})

const totalQueue =
computed(()=>{

  return queueStore.queues.filter(

    queue=>

      queue.userId===auth.user.id

  ).length

})

const finishedQueue =
computed(()=>{

  return queueStore.queues.filter(

    queue=>

      queue.userId===auth.user.id &&

      queue.status==='Selesai'

  ).length

})

const waitingQueue =
computed(()=>{

  return queueStore.queues.filter(

    queue=>

      queue.userId===auth.user.id &&

      queue.status!=='Selesai'

  ).length

})

const save = async()=>{

  try{

    const users = JSON.parse(

      localStorage.getItem('users')

    ) || []

    const index = users.findIndex(

      user => user.id == form.id

    )

    if(index === -1){

      toast.error(

        'User tidak ditemukan'

      )

      return

    }

    const payload = {

      ...users[index],

      name: form.name,

      email: form.email,

      phone: form.phone,

      password:

        password.value ||

        users[index].password

    }

    users[index] = payload

    localStorage.setItem(

      'users',

      JSON.stringify(users)

    )

    localStorage.setItem(

      'user',

      JSON.stringify(payload)

    )

    auth.user = payload

    toast.success(

      'Profil berhasil diperbarui'

    )

    password.value = ''

  }

  catch(error){

    console.error(error)

    toast.error(

      'Gagal memperbarui profil'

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

.profile-grid{

  display:grid;

  grid-template-columns:
  320px 1fr;

  gap:25px;

  margin-bottom:30px;

}

.card{

  background:white;

  border-radius:20px;

  padding:30px;

  box-shadow:
  0 10px 30px rgba(15,23,42,.08);

}

.profile-card{

  text-align:center;

}

.avatar{

  width:130px;

  height:130px;

  margin:auto;

  border-radius:50%;

  display:flex;

  align-items:center;

  justify-content:center;

  background:
  linear-gradient(
    135deg,
    #2563eb,
    #06b6d4
  );

  color:white;

  font-size:55px;

  margin-bottom:20px;

}

.profile-card h2{

  color:#1e293b;

  margin-bottom:8px;

}

.profile-card p{

  color:#64748b;

}

.form-group{

  margin-bottom:20px;

}

.form-group label{

  display:block;

  margin-bottom:8px;

  font-weight:600;

  color:#334155;

}

.form-group input{

  width:100%;

  padding:14px;

  border:1px solid #dbe4ee;

  border-radius:12px;

  outline:none;

  transition:.3s;

  font-size:15px;

}

.form-group input:focus{

  border-color:#2563eb;

  box-shadow:
  0 0 0 4px rgba(37,99,235,.1);

}

.save-btn{

  width:100%;

  margin-top:10px;

  padding:15px;

  border:none;

  border-radius:14px;

  background:
  linear-gradient(
    135deg,
    #2563eb,
    #3b82f6
  );

  color:white;

  font-size:16px;

  font-weight:700;

  cursor:pointer;

  transition:.3s;

}

.save-btn:hover{

  transform:translateY(-3px);

  box-shadow:
  0 12px 25px rgba(37,99,235,.25);

}

.stats{

  display:grid;

  grid-template-columns:
  repeat(3,1fr);

  gap:20px;

}

@media(max-width:992px){

  .profile-grid{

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

  .stats{

    grid-template-columns:1fr;

  }

}

</style>