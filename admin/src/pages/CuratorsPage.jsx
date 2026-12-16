import { useState, useEffect } from 'react'
import { Table, Alert } from 'antd'
import { getCurators } from '../api/curatorsApi'

const columns = [
  {
    title: 'Имя и фамилия',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Телефон',
    dataIndex: 'phone',
    key: 'phone',
  },
  {
    title: 'Электронная почта',
    dataIndex: 'email',
    key: 'email',
    render: (email) => (
      <a href={`mailto:${email}`}>{email}</a>
    ),
  },
  {
    title: 'Описание',
    dataIndex: 'description',
    key: 'description',
    ellipsis: true,
  },
]

function CuratorsPage() {
  const [curators, setCurators] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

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

  return (
    <div>
      <h1>Кураторы</h1>

      {error ? (
        <Alert
          title={error}
          type="error"
          showIcon
        />
      ) : (
        <Table
          columns={columns}
          dataSource={curators}
          rowKey="id"
          loading={loading}
          pagination={{
            pageSize: 10,
            hideOnSinglePage: true,
          }}
          locale={{ emptyText: 'Кураторов пока нет' }}
          scroll={{ x: 800 }}
        />
      )}
    </div>
  )
}

export default CuratorsPage