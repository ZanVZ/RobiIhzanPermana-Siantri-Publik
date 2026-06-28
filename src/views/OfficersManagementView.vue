<template>

  <AdminLayout>

    <div class="header">

      <div>

        <h1>Kelola Petugas</h1>

        <p>Tambah, ubah dan hapus data petugas.</p>

      </div>

      <button
        class="btn-add"
        @click="openAdd"
      >
        + Tambah Petugas
      </button>

    </div>

    <div class="search-box">

      <input
        v-model="keyword"
        placeholder="Cari nama atau email..."
      />

    </div>

    <div class="table-card">

      <table>

        <thead>

          <tr>

            <th>Nama</th>

            <th>Email</th>

            <th>Layanan</th>

            <th width="180">
              Aksi
            </th>

          </tr>

        </thead>

        <tbody>

          <tr
            v-for="officer in filteredOfficers"
            :key="officer.id"
          >

            <td>{{ officer.name }}</td>

            <td>{{ officer.email }}</td>

            <td>{{ officer.service }}</td>

            <td>

              <button
                class="edit"
                @click="openEdit(officer)"
              >
                Edit
              </button>

              <button
                class="delete"
                @click="remove(officer.id)"
              >
                Hapus
              </button>

            </td>

          </tr>

        </tbody>

      </table>

    </div>

    <OfficerModal

      :show="showModal"

      :officer="selectedOfficer"

      @close="showModal=false"

      @save="save"

    />

  </AdminLayout>

</template>

<script setup>

import {

computed,

onMounted,

ref

} from 'vue'

import AdminLayout from '../layouts/AdminLayout.vue'

import OfficerModal from '../components/OfficerModal.vue'

import { useOfficerStore } from '../stores/officerStore'

import { useToastStore } from '../stores/toastStore'

const store = useOfficerStore()

const toast = useToastStore()

const keyword = ref('')

const showModal = ref(false)

const selectedOfficer = ref({})

onMounted(

async()=>{

await store.fetchOfficers()

}

)

const filteredOfficers = computed(()=>{

return store.officers.filter(

item=>

item.name

.toLowerCase()

.includes(

keyword.value.toLowerCase()

)

||

item.email

.toLowerCase()

.includes(

keyword.value.toLowerCase()

)

)

})

const openAdd=()=>{

selectedOfficer.value={}

showModal.value=true

}

const openEdit=(officer)=>{

selectedOfficer.value={...officer}

showModal.value=true

}

const save=async(data)=>{

try{

if(data.id){

await store.updateOfficer(

data.id,

data

)

toast.success(

'Petugas berhasil diperbarui'

)

}

else{

await store.addOfficer(data)

toast.success(

'Petugas berhasil ditambahkan'

)

}

showModal.value=false

}

catch(error){

toast.error(

'Terjadi kesalahan'

)

}

}

const remove=async(id)=>{

if(

!confirm(

'Yakin ingin menghapus petugas?'

)

)

return

await store.deleteOfficer(id)

toast.success(

'Petugas berhasil dihapus'

)

}

</script>

<style scoped>

.header{

display:flex;

justify-content:space-between;

align-items:center;

margin-bottom:30px;

}

.header h1{

font-size:34px;

color:#1e293b;

}

.header p{

margin-top:6px;

color:#64748b;

}

.btn-add{

background:#2563eb;

color:white;

border:none;

padding:14px 24px;

border-radius:12px;

cursor:pointer;

font-weight:600;

}

.btn-add:hover{

background:#1d4ed8;

}

.search-box{

margin-bottom:25px;

}

.search-box input{

width:350px;

padding:14px;

border-radius:12px;

border:1px solid #cbd5e1;

}

.table-card{

background:white;

border-radius:20px;

padding:25px;

box-shadow:0 8px 25px rgba(0,0,0,.08);

}

table{

width:100%;

border-collapse:collapse;

}

th{

text-align:left;

padding:15px;

background:#f8fafc;

}

td{

padding:15px;

border-bottom:1px solid #e2e8f0;

}

.edit{

background:#2563eb;

color:white;

border:none;

padding:8px 15px;

border-radius:8px;

margin-right:10px;

cursor:pointer;

}

.delete{

background:#ef4444;

color:white;

border:none;

padding:8px 15px;

border-radius:8px;

cursor:pointer;

}

.edit:hover{

background:#1d4ed8;

}

.delete:hover{

background:#dc2626;

}

</style>