import './globals.css'
import MainLayout from '../components/layout/MainLayout'

export const metadata = {
  title: 'Paint Our Schools',
  description: 'Supporting schools through donations and community involvement',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <MainLayout>
          {children}
        </MainLayout>
      </body>
    </html>
  )
}
