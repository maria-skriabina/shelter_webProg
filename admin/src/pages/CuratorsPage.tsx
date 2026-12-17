import { useState, useEffect } from 'react'
import { Table, Alert, Button, Flex } from 'antd'
import type { TableColumnsType } from 'antd'
import { PlusOutlined, EditOutlined } from '@ant-design/icons'
import { getCurators } from '../api/curatorsApi'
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

  function handleSave(data: CuratorInput) {
    if (editingCurator) {
      setCurators(current =>
        current.map(item =>
          item.id === editingCurator.id
            ? { ...item, ...data }
            : item
        )
      )
    } else {
      setCurators(current => {
        const nextId = Math.max(0, ...current.map(item => item.id)) + 1

        return [{ ...data, id: nextId }, ...current]
      })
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
            pageSize: 10,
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