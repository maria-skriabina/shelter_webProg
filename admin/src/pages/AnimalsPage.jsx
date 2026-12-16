import { useState, useEffect } from 'react'
import { Table, Tag, Alert, Button, Flex } from 'antd'
import { PlusOutlined, EditOutlined } from '@ant-design/icons'
import { getAnimals } from '../api/animalsApi'
import { getShelters } from '../api/sheltersApi'
import { getCurators } from '../api/curatorsApi'
import AnimalForm from '../components/AnimalForm'

const statusColors = {
  'Ищет дом': 'green',
  'На лечении': 'orange',
  'Нашёл семью': 'blue',
}

const columns = [
  {
    title: 'Кличка',
    dataIndex: 'name',
  },
  {
    title: 'Вид',
    dataIndex: 'species',
  },
  {
    title: 'Порода',
    dataIndex: 'breed',
    render: breed => breed || '—',
  },
  {
    title: 'Возраст',
    dataIndex: 'ageMonths',
    render: age => `${age} мес.`,
  },
  {
    title: 'Пол',
    dataIndex: 'gender',
  },
  {
    title: 'Приют',
    dataIndex: ['shelter', 'name'],
  },
  {
    title: 'Куратор',
    dataIndex: ['curator', 'name'],
  },
  {
    title: 'Статус',
    dataIndex: 'status',
    render: status => (
      <Tag color={statusColors[status]}>
        {status}
      </Tag>
    ),
  },
]

function AnimalsPage() {
  const [animals, setAnimals] = useState([])
  const [shelters, setShelters] = useState([])
  const [curators, setCurators] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingAnimal, setEditingAnimal] = useState(null)
  const [page, setPage] = useState(1)

  useEffect(() => {
    let ignore = false

    async function loadData() {
      try {
        const [animalList, shelterList, curatorList] = await Promise.all([
          getAnimals(),
          getShelters(),
          getCurators(),
        ])

        if (!ignore) {
          setAnimals(animalList)
          setShelters(shelterList)
          setCurators(curatorList)
        }
      } catch {
        if (!ignore) {
          setError('Не удалось загрузить данные. Обновите страницу.')
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    loadData()

    return () => {
      ignore = true
    }
  }, [])

  function openForm(animal = null) {
    setEditingAnimal(animal)
    setIsFormOpen(true)
  }

  function closeForm() {
    setIsFormOpen(false)
    setEditingAnimal(null)
  }

  function handleSave(data) {
    const record = {
      ...data,
      shelter: shelters.find(item => item.id === data.shelterId),
      curator: curators.find(item => item.id === data.curatorId),
    }

    if (editingAnimal) {
      setAnimals(current =>
        current.map(item =>
          item.id === editingAnimal.id
            ? { ...item, ...record }
            : item
        )
      )
    } else {
      const newAnimal = {
        ...record,
        id: crypto.randomUUID(),
      }

      setAnimals(current => [newAnimal, ...current])
      setPage(1)
    }

    closeForm()
  }

  const tableColumns = [
    ...columns,
    {
      title: 'Действия',
      key: 'actions',
      width: 185,
      render: (_, animal) => (
        <Button
          icon={<EditOutlined />}
          onClick={() => openForm(animal)}
        >
          Редактировать
        </Button>
      ),
    },
  ]

  return (
    <div>
      <Flex justify="space-between" align="start" wrap gap={12}>
        <h1>Животные</h1>

        <Button
          type="primary"
          icon={<PlusOutlined />}
          disabled={loading || Boolean(error)}
          onClick={() => openForm()}
        >
          Добавить животное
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
          dataSource={animals}
          rowKey="id"
          loading={loading}
          pagination={{
            current: page,
            pageSize: 10,
            showSizeChanger: false,
            onChange: setPage,
          }}
          locale={{ emptyText: 'Животных пока нет' }}
          scroll={{ x: 1250 }}
        />
      )}

      {isFormOpen && (
        <AnimalForm
          animal={editingAnimal}
          shelters={shelters}
          curators={curators}
          onSave={handleSave}
          onCancel={closeForm}
        />
      )}
    </div>
  )
}

export default AnimalsPage