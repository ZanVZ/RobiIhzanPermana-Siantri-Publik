import { defineStore } from 'pinia'

const STORAGE_KEY = 'officers'

export const useOfficerStore = defineStore('officers', {

  state: () => ({

    officers: []

  }),

  actions: {

    async fetchOfficers() {

      const data = JSON.parse(

        localStorage.getItem(STORAGE_KEY)

      ) || []

      this.officers = data

    },

    async addOfficer(officer) {

      this.officers.push({

        ...officer,

        id: Date.now().toString()

      })

      localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(this.officers)

      )

    },

    async updateOfficer(id, officer) {

      const index = this.officers.findIndex(

        item => item.id == id

      )

      if (index !== -1) {

        this.officers[index] = {

          ...officer,

          id

        }

      }

      localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(this.officers)

      )

    },

    async deleteOfficer(id) {

      this.officers = this.officers.filter(

        item => item.id != id

      )

      localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(this.officers)

      )

    }

  }

})