import { ref } from 'vue'

const darkMode = ref(
  localStorage.getItem('theme')
  === 'dark'
)

export function useDarkMode(){

  const toggleDarkMode = ()=>{

    darkMode.value =
      !darkMode.value

    document.documentElement
      .classList.toggle(
        'dark',
        darkMode.value
      )

    localStorage.setItem(
      'theme',
      darkMode.value
      ? 'dark'
      : 'light'
    )

  }

  return {
    darkMode,
    toggleDarkMode
  }

}