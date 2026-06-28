<template>

  <div class="chart-card">

    <Bar
      :data="chartData"
      :options="chartOptions"
    />

  </div>

</template>

<script setup>

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
}
from 'chart.js'

import { Bar }
from 'vue-chartjs'

import { computed }
from 'vue'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

const props =
defineProps({
  queues:Array
})

const chartData =
computed(()=>({

  labels:[
    'Menunggu',
    'Dipanggil',
    'Dilayani',
    'Selesai'
  ],

  datasets:[

    {
      label:'Jumlah Antrian',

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
        '#8b5cf6',
        '#10b981'
      ]

    }

  ]

}))

const chartOptions = {

  responsive:true,

  plugins:{

    legend:{
      position:'top'
    }

  }

}

</script>

<style scoped>

.chart-card{

  background:white;

  padding:20px;

  border-radius:20px;

  box-shadow:
  0 5px 20px rgba(0,0,0,.05);

}

</style>