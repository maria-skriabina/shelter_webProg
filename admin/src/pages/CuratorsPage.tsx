import { useState, useEffect } from 'react'
import { Table, Alert, Button, Flex, message } from 'antd'
import type { TableColumnsType } from 'antd'
import { PlusOutlined, EditOutlined } from '@ant-design/icons'
import { getCurators, createCurator, updateCurator } from '../api/curatorsApi'
import CuratorForm from '../components/CuratorForm'
import type { Curator, CuratorInput } from '../types'

const columns: TableColumnsType<Curator> = [
  {
    title: 'Имя и фамилия',
    dataIndex: 'name',
  },
  {
    title: 'Телефон',
    dataIndex: 'phone',
  },
  {
    title: 'Электронная почта',
    dataIndex: 'email',
    render: (email: string) => (
      <a href={`mailto:${email}`}>{email}</a>
    ),
  },
  {
    title: 'Описание',
    dataIndex: 'description',
    ellipsis: true,
  },
]

function CuratorsPage() {
  const [curators, setCurators] = useState<Curator[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingCurator, setEditingCurator] = useState<Curator | null>(null)

  const [messageApi, contextHolder] = message.useMessage()
  const [page, setPage] = useState(1)

  useEffect(() => {
    let ignore = false

    async function loadCurators() {
      try {
        const data = await getCurators()

        if (!ignore) {
          setCurators(data)
        }
      } catch {
        if (!ignore) {
          setError('Не удалось загрузить список кураторов')
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    loadCurators()

    return () => {
      ignore = true
    }
  }, [])

  function openForm(curator: Curator | null = null) {
    setEditingCurator(curator)
    setIsFormOpen(true)
  }

  function closeForm() {
    setIsFormOpen(false)
    setEditingCurator(null)
  }

  async function handleSave(data: CuratorInput) {
    if (editingCurator) {
      const updated = await updateCurator(editingCurator, data)

      if (updated) {
        setCurators(current =>
          current.map(item => item.id === updated.id ? updated : item)
        )
        messageApi.success('Изменения сохранены')
      } else {
        messageApi.info('Изменений нет')
      }
    } else {
      const created = await createCurator(data)
      setCurators(current => [created, ...current])
      setPage(1)
      messageApi.success('Куратор добавлен')
    }

    closeForm()
  }

  const tableColumns: TableColumnsType<Curator> = [
    ...columns,
    {
      title: 'Действия',
      key: 'actions',
      width: 185,
      render: (_, curator) => (
        <Button
          icon={<EditOutlined />}
          onClick={() => openForm(curator)}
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
        <h1>Кураторы</h1>

        <Button
          type="primary"
          icon={<PlusOutlined />}
          disabled={loading || Boolean(error)}
          onClick={() => openForm()}
        >
          Добавить куратора
        </Button>
      </Flex>

      {error ? (
        <Alert
          title={error}
          type="error"
          showIcon
        />
      ) : (
        <Table<Curator>
          columns={tableColumns}
          dataSource={curators}
          rowKey="id"
          loading={loading}
          pagination={{
            current: page,
            onChange: setPage,
            pageSize: 10,
            showSizeChanger: false,
            hideOnSinglePage: true,
          }}
          locale={{ emptyText: 'Кураторов пока нет' }}
          scroll={{ x: 1000 }}
        />
      )}

      {isFormOpen && (
        <CuratorForm
          curator={editingCurator}
          onSave={handleSave}
          onCancel={closeForm}
        />
      )}
    </div>
  )
}

export default CuratorsPage
