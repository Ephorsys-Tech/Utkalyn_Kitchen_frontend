import { Toaster as HotToaster } from 'react-hot-toast'

const Toaster = () => {
  return (
    <HotToaster
      position='top-right'
      reverseOrder={false}
      gutter={10}
      containerClassName='utkalyn-toaster'
      toastOptions={{
        duration: 3500,

        style: {
          background: '#ffffff',
          color: '#242424',
          padding: '14px 16px',
          borderRadius: '14px',
          fontSize: '13px',
          fontWeight: '600',
          boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
          border: '1px solid #f1f1f1',
          maxWidth: '380px'
        },

        success: {
          iconTheme: {
            primary: '#16a34a',
            secondary: '#ffffff'
          }
        },

        error: {
          iconTheme: {
            primary: '#dc2626',
            secondary: '#ffffff'
          }
        }
      }}
    />
  )
}

export default Toaster
