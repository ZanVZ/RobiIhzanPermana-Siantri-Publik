<template>

  <div class="chart-card">

    <h3>Status Antrian</h3>

    <Pie
      :data="chartData"
      :options="options"
    />

  </div>

</template>

<script setup>

import {

computed

} from 'vue'

import {

Pie

} from 'vue-chartjs'

import {

Chart,

ArcElement,

Tooltip,

Legend

} from 'chart.js'

Chart.register(

ArcElement,

Tooltip,

Legend

)

const props = defineProps({

  queues:Array

})

const chartData = computed(()=>({

  labels:[

    'Menunggu',

    'Dipanggil',

    'Dilayani',

    'Selesai'

  ],

  datasets:[{

    data:[

      props.queues.filter(

        q=>q.status==='Menunggu'

      ).length,

      props.queues.filter(

        q=>q.status==='Dipanggil'

      ).length,

      props.queues.filter(

        q=>q.status==='Sedang Dilayani'

      ).length,

      props.queues.filter(

        q=>q.status==='Selesai'

      ).length

    ],

    backgroundColor:[

      '#f59e0b',

      '#3b82f6',

      '#22c55e',

      '#64748b'

    ]

  }]

}))

const options={

  responsive:true,

  maintainAspectRatio:false

}

</script>

<style scoped>

.chart-card{

  background:white;

  border-radius:20px;

  padding:25px;

  height:420px;

  box-shadow:0 8px 25px rgba(0,0,0,.08);

}

h3{

  margin-bottom:20px;

}

</style>