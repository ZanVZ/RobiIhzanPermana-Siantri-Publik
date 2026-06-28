import { defineStore } from 'pinia'

export const useToastStore = defineStore('toastStore', {

  state: () => ({

    show: false,
    message: '',
    type: 'success'

  }),

  actions: {

    success(message) {

      this.message = message
      this.type = 'success'
      this.show = true

      setTimeout(() => {

        this.show = false

      }, 3000)

    },

    error(message) {

      this.message = message
      this.type = 'error'
      this.show = true

      setTimeout(() => {

        this.show = false

      }, 3000)

    }

  }

})