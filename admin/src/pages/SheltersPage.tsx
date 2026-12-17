import { useState, useEffect } from 'react'
import { Table, Alert, Button, Flex, message } from 'antd'
import type { TableColumnsType } from 'antd'
import { PlusOutlined, EditOutlined } from '@ant-design/icons'
import { getShelters, createShelter, updateShelter } from '../api/sheltersApi'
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

  const [messageApi, contextHolder] = message.useMessage()
  const [page, setPage] = useState(1)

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

  async function handleSave(data: ShelterInput) {
    if (editingShelter) {
      const updated = await updateShelter(editingShelter, data)

      if (updated) {
        setShelters(current =>
          current.map(item => item.id === updated.id ? updated : item)
        )
        messageApi.success('Изменения сохранены')
      } else {
        messageApi.info('Изменений нет')
      }
    } else {
      const created = await createShelter(data)
      setShelters(current => [created, ...current])
      setPage(1)
      messageApi.success('Приют добавлен')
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
      {contextHolder}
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
            current: page,
            onChange: setPage,
            pageSize: 10,
            showSizeChanger: false,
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
