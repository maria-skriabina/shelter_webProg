import { useState, useEffect } from 'react'
import { Table, Alert, Button, Flex } from 'antd'
import type { TableColumnsType } from 'antd'
import { PlusOutlined, EditOutlined } from '@ant-design/icons'
import { getShelters } from '../api/sheltersApi'
import ShelterForm from '../components/ShelterForm'
import type { Shelter, ShelterInput } from '../types'

const columns: TableColumnsType<Shelter> = [
  {
    title: 'Название',
    dataIndex: 'name',
  },
  {
    title: 'Адрес',
    dataIndex: 'address',
  },
  {
    title: 'Телефон',
    dataIndex: 'phone',
  },
  {
    title: 'График работы',
    dataIndex: 'workingHours',
  },
  {
    title: 'Описание',
    dataIndex: 'description',
    ellipsis: true,
  },
]

function SheltersPage() {
  const [shelters, setShelters] = useState<Shelter[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingShelter, setEditingShelter] = useState<Shelter | null>(null)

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

  function openForm(shelter: Shelter | null = null) {
    setEditingShelter(shelter)
    setIsFormOpen(true)
  }

  function closeForm() {
    setIsFormOpen(false)
    setEditingShelter(null)
  }

  function handleSave(data: ShelterInput) {
    if (editingShelter) {
      setShelters(current =>
        current.map(item =>
          item.id === editingShelter.id
            ? { ...item, ...data }
            : item
        )
      )
    } else {
      setShelters(current => {
        const nextId = Math.max(0, ...current.map(item => item.id)) + 1

        return [{ ...data, id: nextId }, ...current]
      })
    }

    closeForm()
  }

  const tableColumns: TableColumnsType<Shelter> = [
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
        <Table<Shelter>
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