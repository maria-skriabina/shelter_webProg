import { useState, useEffect } from 'react'
import { Table, Tag, Alert } from 'antd'
import { getAnimals } from '../api/animalsApi'

const statusColors = {
  'Ищет дом': 'green',
  'На лечении': 'orange',
  'Нашёл семью': 'blue',
}

const columns = [
  {
    title: 'Кличка',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Вид',
    dataIndex: 'species',
    key: 'species',
  },
  {
    title: 'Порода',
    dataIndex: 'breed',
    key: 'breed',
    render: (breed) => breed || '—',
  },
  {
    title: 'Возраст',
    dataIndex: 'ageMonths',
    key: 'ageMonths',
    render: (age) => `${age} мес.`,
  },
  {
    title: 'Пол',
    dataIndex: 'gender',
    key: 'gender',
  },
  {
    title: 'Приют',
    dataIndex: ['shelter', 'name'],
    key: 'shelter',
  },
  {
    title: 'Куратор',
    dataIndex: ['curator', 'name'],
    key: 'curator',
  },
  {
    title: 'Статус',
    dataIndex: 'status',
    key: 'status',
    render: (status) => (
      <Tag color={statusColors[status]}>
        {status}
      </Tag>
    ),
  },
]

function AnimalsPage() {
  const [animals, setAnimals] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false

    async function loadAnimals() {
      try {
        const data = await getAnimals()

        if (!ignore) {
          setAnimals(data)
        }
      } catch {
        if (!ignore) {
          setError('Не удалось загрузить список животных')
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    loadAnimals()

    return () => {
      ignore = true
    }
  }, [])

  return (
    <div>
      <h1>Животные</h1>

      {error ? (
        <Alert
          title={error}
          type="error"
          showIcon
        />
      ) : (
        <Table
          columns={columns}
          dataSource={animals}
          rowKey="id"
          loading={loading}
          pagination={{ pageSize: 10 }}
          locale={{ emptyText: 'Животных пока нет' }}
          scroll={{ x: 1000 }}
        />
      )}
    </div>
  )
}

export default AnimalsPage