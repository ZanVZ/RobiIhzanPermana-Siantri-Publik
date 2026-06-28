<template>

  <div class="chart-card">

    <h3>Layanan Terpopuler</h3>

    <Bar
      :data="chartData"
      :options="options"
    />

  </div>

</template>

<script setup>

import { computed } from 'vue'

import { Bar } from 'vue-chartjs'

import {

  Chart,

  CategoryScale,

  LinearScale,

  BarElement,

  Tooltip,

  Legend

} from 'chart.js'

Chart.register(

  CategoryScale,

  LinearScale,

  BarElement,

  Tooltip,

  Legend

)

const props = defineProps({

  queues:{

    type:Array,

    default:()=>[]

  }

})

const chartData = computed(()=>{

  const services={}

  props.queues.forEach(queue=>{

    services[queue.serviceName]=

      (services[queue.serviceName]||0)+1

  })

  return{

    labels:Object.keys(services),

    datasets:[{

      label:'Jumlah Antrian',

      data:Object.values(services),

      backgroundColor:'#2563eb'

    }]

  }

})

const options={

  responsive:true,

  maintainAspectRatio:false,

  plugins:{

    legend:{

      display:false

    }

  }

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