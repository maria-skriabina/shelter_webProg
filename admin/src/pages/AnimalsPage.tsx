import { useState, useEffect } from 'react'
import { Table, Tag, Alert, Button, Flex, message } from 'antd'
import type { TableColumnsType } from 'antd'
import { PlusOutlined, EditOutlined } from '@ant-design/icons'
import { getAnimals } from '../api/animalsApi'
import { getShelters } from '../api/sheltersApi'
import { getCurators } from '../api/curatorsApi'
import AnimalForm from '../components/AnimalForm'
import type { Animal, AnimalInput, AnimalStatus, Shelter, Curator } from '../types'

const statusColors: Record<AnimalStatus, string> = {
  'Ищет дом': 'green',
  'На лечении': 'orange',
  'Нашёл семью': 'blue',
}

const columns: TableColumnsType<Animal> = [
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
    render: (breed: string | null) => breed || '—',
  },
  {
    title: 'Возраст',
    dataIndex: 'ageMonths',
    render: (age: number) => `${age} мес.`,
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
    render: (status: AnimalStatus) => (
      <Tag color={statusColors[status]}>
        {status}
      </Tag>
    ),
  },
]

function AnimalsPage() {
  const [animals, setAnimals] = useState<Animal[]>([])
  const [shelters, setShelters] = useState<Shelter[]>([])
  const [curators, setCurators] = useState<Curator[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingAnimal, setEditingAnimal] = useState<Animal | null>(null)
  const [page, setPage] = useState(1)
  const [messageApi, contextHolder] = message.useMessage()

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

  function openForm(animal: Animal | null = null) {
    setEditingAnimal(animal)
    setIsFormOpen(true)
  }

  function closeForm() {
    setIsFormOpen(false)
    setEditingAnimal(null)
  }

  function handleSave(data: AnimalInput) {
    const shelter = shelters.find(item => item.id === data.shelterId)
    const curator = curators.find(item => item.id === data.curatorId)

    if (!shelter || !curator) {
      messageApi.error('Проверьте выбранный приют и куратора')
      return
    }

    const record = {
      ...data,
      shelter,
      curator,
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
      setAnimals(current => {
        const nextId = Math.max(0, ...current.map(item => item.id)) + 1

        return [{ ...record, id: nextId }, ...current]
      })

      setPage(1)
    }

    closeForm()
  }

  const tableColumns: TableColumnsType<Animal> = [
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
      {contextHolder}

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
        <Table<Animal>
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