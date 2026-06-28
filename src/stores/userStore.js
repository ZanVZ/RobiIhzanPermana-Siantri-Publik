import { defineStore } from 'pinia'

const STORAGE_KEY = 'users'

export const useUserStore = defineStore('userStore', {

  state: () => ({

    users: [],

    loading: false

  }),

  getters: {

    totalUsers: (state) => state.users.length

  },

  actions: {

    async fetchUsers() {

      this.loading = true

      try {

        const data = JSON.parse(

          localStorage.getItem(STORAGE_KEY)

        ) || []

        this.users = data

      }

      catch (error) {

        console.error(error)

      }

      finally {

        this.loading = false

      }

    },

    async addUser(user) {

      this.users.push({

        ...user,

        id: Date.now().toString()

      })

      localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(this.users)

      )

    },

    async updateUser(id, user) {

      const index = this.users.findIndex(

        item => item.id == id

      )

      if (index !== -1) {

        this.users[index] = {

          ...user,

          id

        }

      }

      localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(this.users)

      )

    },

    async deleteUser(id) {

      this.users = this.users.filter(

        item => item.id != id

      )

      localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(this.users)

      )

    }

  }

})