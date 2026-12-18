import { Layout, Menu } from 'antd'
import {
  HeartOutlined,
  HomeOutlined,
  TeamOutlined,
} from '@ant-design/icons'

const { Sider } = Layout

export type PageKey = 'animals' | 'shelters' | 'curators'

interface SidebarProps {
  activePage: PageKey
  onPageChange: (page: PageKey) => void
}

const items = [
  {
    key: 'animals',
    icon: <HeartOutlined />,
    label: 'Животные',
  },
  {
    key: 'shelters',
    icon: <HomeOutlined />,
    label: 'Приюты',
  },
  {
    key: 'curators',
    icon: <TeamOutlined />,
    label: 'Кураторы',
  },
]

function Sidebar({ activePage, onPageChange }: SidebarProps) {
  function handleMenuClick(key: string) {
    if (key === 'animals' || key === 'shelters' || key === 'curators') {
      onPageChange(key)
    }
  }

  return (
    <Sider width={240}>
      <div className="sidebar-title">
        Панель управления
      </div>

      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[activePage]}
        items={items}
        onClick={({ key }) => handleMenuClick(key)}
      />
    </Sider>
  )
}

export default Sidebar