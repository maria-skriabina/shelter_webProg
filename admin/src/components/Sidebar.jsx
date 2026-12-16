import { Layout, Menu } from 'antd'
import {
  HeartOutlined,
  HomeOutlined,
  TeamOutlined,
} from '@ant-design/icons'

const { Sider } = Layout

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

function Sidebar({ activePage, onPageChange }) {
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
        onClick={({ key }) => onPageChange(key)}
      />
    </Sider>
  )
}

export default Sidebar