import { defineStore } from 'pinia'

export const useStatsStore = defineStore('statsStore', {

  state: () => ({

    totalUsers: 0,
    totalOfficers: 0,
    totalServices: 0,
    totalQueues: 0

  }),

  actions: {

    setStats(stats) {

      this.totalUsers = stats.totalUsers

      this.totalOfficers =
        stats.totalOfficers

      this.totalServices =
        stats.totalServices

      this.totalQueues =
        stats.totalQueues

    }

  }

})