import { useState, useEffect } from 'react'
import { Table, Alert, Button, Flex } from 'antd'
import { PlusOutlined, EditOutlined } from '@ant-design/icons'
import { getShelters } from '../api/sheltersApi'
import ShelterForm from '../components/ShelterForm'

const columns = [
  {
    title: 'Название',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Адрес',
    dataIndex: 'address',
    key: 'address',
  },
  {
    title: 'Телефон',
    dataIndex: 'phone',
    key: 'phone',
  },
  {
    title: 'График работы',
    dataIndex: 'workingHours',
    key: 'workingHours',
  },
  {
    title: 'Описание',
    dataIndex: 'description',
    key: 'description',
    ellipsis: true,
  },
]

function SheltersPage() {
  const [shelters, setShelters] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingShelter, setEditingShelter] = useState(null)

  useEffect(() => {
    let ignore = false

    async function loadShelters() {
      try {
        const data = await getShelters()

        if (!ignore) {
          setShelters(data)
        }
      } catch {
        if (!ignore) {
          setError('Не удалось загрузить список приютов')
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    loadShelters()

    return () => {
      ignore = true
    }
  }, [])

  function openForm(shelter = null) {
    setEditingShelter(shelter)
    setIsFormOpen(true)
  }

  function closeForm() {
    setIsFormOpen(false)
    setEditingShelter(null)
  }

  function handleSave(data) {
    if (editingShelter) {
      setShelters(current =>
        current.map(item =>
          item.id === editingShelter.id
            ? { ...item, ...data }
            : item
        )
      )
    } else {
      const newShelter = {
        ...data,
        id: crypto.randomUUID(),
      }

      setShelters(current => [newShelter, ...current])
    }

    closeForm()
  }

  const tableColumns = [
    ...columns,
    {
      title: 'Действия',
      key: 'actions',
      width: 185,
      render: (_, shelter) => (
        <Button
          icon={<EditOutlined />}
          onClick={() => openForm(shelter)}
        >
          Редактировать
        </Button>
      ),
    },
  ]

  return (
    <div>
      <Flex justify="space-between" align="start" wrap gap={12}>
        <h1>Приюты</h1>

        <Button
          type="primary"
          icon={<PlusOutlined />}
          disabled={loading || Boolean(error)}
          onClick={() => openForm()}
        >
          Добавить приют
        </Button>
      </Flex>

      {error ? (
        <Alert
          title={error}
          type="error"
          showIcon
        />
      ) : (
        <Table
          columns={tableColumns}
          dataSource={shelters}
          rowKey="id"
          loading={loading}
          pagination={{
            pageSize: 10,
            hideOnSinglePage: true,
          }}
          locale={{ emptyText: 'Приютов пока нет' }}
          scroll={{ x: 1100 }}
        />
      )}

      {isFormOpen && (
        <ShelterForm
          shelter={editingShelter}
          onSave={handleSave}
          onCancel={closeForm}
        />
      )}
    </div>
  )
}

export default SheltersPage