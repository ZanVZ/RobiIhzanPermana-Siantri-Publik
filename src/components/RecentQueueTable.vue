<template>

<div class="card">

    <div class="title">

        <h2>Antrian Terbaru</h2>

    </div>

    <table>

        <thead>

            <tr>

                <th>No</th>

                <th>Nama</th>

                <th>Layanan</th>

                <th>Status</th>

            </tr>

        </thead>

        <tbody>

            <tr
                v-for="queue in latestQueues"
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
                        :class="queue.status"
                    >
                        {{ queue.status }}
                    </span>

                </td>

            </tr>

        </tbody>

    </table>

</div>

</template>

<script setup>

import { computed } from 'vue'

const props = defineProps({

    queues:Array

})

const latestQueues = computed(()=>{

    return [...props.queues]
        .reverse()
        .slice(0,5)

})

</script>

<style scoped>

.card{

background:white;

padding:25px;

border-radius:18px;

box-shadow:0 10px 30px rgba(0,0,0,.08);

margin-top:30px;

}

.title{

margin-bottom:20px;

}

table{

width:100%;

border-collapse:collapse;

}

th{

background:#2563eb;

color:white;

padding:15px;

}

td{

padding:15px;

border-bottom:1px solid #eee;

}

.badge{

padding:6px 12px;

border-radius:20px;

font-size:13px;

font-weight:600;

}

.Menunggu{

background:#fef3c7;

color:#92400e;

}

.Dipanggil{

background:#dbeafe;

color:#1d4ed8;

}

.Sedang\ Dilayani{

background:#dcfce7;

color:#166534;

}

.Selesai{

background:#e5e7eb;

color:#374151;

}

</style>