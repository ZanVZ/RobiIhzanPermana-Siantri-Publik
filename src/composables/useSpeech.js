export function useSpeech() {

  const speak = (queue) => {

    if (!window.speechSynthesis) return

    window.speechSynthesis.cancel()

    const text =

      `Nomor antrian ${queue.queueNumber}, atas nama ${queue.userName}, silakan menuju loket pelayanan ${queue.serviceName}.`

    const utterance = new SpeechSynthesisUtterance(text)

    utterance.lang = 'id-ID'

    utterance.rate = 0.9

    utterance.pitch = 1

    utterance.volume = 1

    window.speechSynthesis.speak(utterance)

  }

  return {

    speak

  }

}