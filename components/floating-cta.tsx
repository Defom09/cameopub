'use client'

import { motion } from 'framer-motion'

const WHATSAPP_NUMBER = '212612345678'
const WHATSAPP_MESSAGE = "Bonjour, je suis intéressé par vos services de publicité LED mobile."

export function FloatingCTA() {
  const handleWhatsApp = () => {
    const encodedMessage = encodeURIComponent(WHATSAPP_MESSAGE)
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <motion.button
      onClick={handleWhatsApp}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-8 right-8 z-40 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-[#25D366]/50 transition-all duration-300 hover:bg-[#20ba5a]"
      title="Contactez-nous sur WhatsApp"
      aria-label="Contactez-nous sur WhatsApp"
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="white"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 0C5.373 0 0 5.373 0 12c0 2.127.551 4.126 1.518 5.867L0 24l6.434-1.686C8.099 23.448 9.999 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm.212 19.703c-4.07 0-7.39-3.36-7.39-7.493 0-4.133 3.32-7.493 7.39-7.493 4.071 0 7.391 3.36 7.391 7.493 0 4.133-3.32 7.493-7.391 7.493zm4.044-5.564c-.223-.112-1.32-.652-1.524-.727-.204-.075-.352-.112-.5.112-.148.223-.575.727-.706.876-.13.149-.26.167-.483.056-.223-.112-.941-.347-1.793-1.106-.663-.59-1.11-1.318-1.24-1.541-.13-.223-.014-.344.098-.455.1-.1.223-.26.335-.39.112-.13.149-.223.223-.372.075-.149.037-.279-.019-.391-.056-.112-.5-1.205-.684-1.649-.18-.434-.363-.375-.5-.382-.13-.007-.279-.009-.429-.009-.149 0-.391.056-.596.279-.205.223-.784.766-.784 1.87 0 1.104.804 2.17.916 2.319.112.149 1.582 2.415 3.834 3.387.536.231.954.369 1.279.472.537.171 1.026.147 1.413.089.431-.064 1.32-.539 1.506-1.061.186-.522.186-.969.13-1.061-.056-.093-.204-.149-.427-.26z"
        />
      </svg>
    </motion.button>
  )
}
