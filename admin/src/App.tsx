import { useState } from 'react'
import { Layout } from 'antd'
import Sidebar, { type PageKey } from './components/Sidebar'
import AnimalsPage from './pages/AnimalsPage'
import SheltersPage from './pages/SheltersPage'
import CuratorsPage from './pages/CuratorsPage'
import './App.css'

const { Content } = Layout

function App() {
  const [activePage, setActivePage] = useState<PageKey>('animals')

  return (
    <Layout className="app-layout">
      <Sidebar
        activePage={activePage}
        onPageChange={setActivePage}
      />

      <Content className="main-content">
        {activePage === 'animals' && <AnimalsPage />}
        {activePage === 'shelters' && <SheltersPage />}
        {activePage === 'curators' && <CuratorsPage />}
      </Content>
    </Layout>
  )
}

export default App