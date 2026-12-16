import { useState, useEffect } from 'react'
import { Table, Alert } from 'antd'
import { getShelters } from '../api/sheltersApi'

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

  return (
    <div>
      <h1>Приюты</h1>

      {error ? (
        <Alert
          title={error}
          type="error"
          showIcon
        />
      ) : (
        <Table
          columns={columns}
          dataSource={shelters}
          rowKey="id"
          loading={loading}
          pagination={{
            pageSize: 10,
            hideOnSinglePage: true,
          }}
          locale={{ emptyText: 'Приютов пока нет' }}
          scroll={{ x: 900 }}
        />
      )}
    </div>
  )
}

export default SheltersPage