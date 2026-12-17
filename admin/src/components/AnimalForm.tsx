import { useRef, useState } from 'react'
import { ApiError } from '../api/client'
import { Alert, Modal, Form, Input, InputNumber, Select, Row, Col } from 'antd'
import type {
  Animal,
  AnimalInput,
  AnimalSpecies,
  AnimalGender,
  AnimalStatus,
  Shelter,
  Curator,
} from '../types'

interface AnimalFormProps {
  animal: Animal | null
  shelters: Shelter[]
  curators: Curator[]
  onSave: (data: AnimalInput) => Promise<void>
  onCancel: () => void
}

const speciesOptions: AnimalSpecies[] = ['Кошка', 'Собака']

const genderOptions: AnimalGender[] = ['Мальчик', 'Девочка']

const statusOptions: AnimalStatus[] = [
  'Ищет дом',
  'На лечении',
  'Нашёл семью',
]

function AnimalForm({
  animal,
  shelters,
  curators,
  onSave,
  onCancel,
}: AnimalFormProps) {
  const [form] = Form.useForm<AnimalInput>()
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)
  const pending = useRef(false)

  async function handleSubmit(values: AnimalInput) {
    if (pending.current) return

    const data: AnimalInput = {
      name: values.name.trim(),
      species: values.species,
      breed: values.breed?.trim() || null,
      ageMonths: values.ageMonths,
      gender: values.gender,
      status: values.status,
      shelterId: values.shelterId,
      curatorId: values.curatorId,
      description: values.description.trim(),
      imageUrl: values.imageUrl?.trim() || null,
    }

    pending.current = true
    setSaving(true)
    setSaveError(null)

    try {
      await onSave(data)
    } catch (error) {
      if (error instanceof ApiError) {
        setSaveError(error.message)
        const keys = Object.keys(data) as (keyof AnimalInput)[]
        form.setFields(
          keys
            .filter(name => error.fields[name])
            .map(name => ({ name, errors: [error.fields[name]] })),
        )
      } else {
        setSaveError('Не удалось подтвердить сохранение. Проверьте соединение и обновите список животных перед повторной попыткой.')
      }
    } finally {
      pending.current = false
      setSaving(false)
    }
  }

  return (
    <Modal
      open
      title={animal ? 'Редактировать животное' : 'Добавить животное'}
      onCancel={() => {
        if (!pending.current) onCancel()
      }}
      onOk={() => form.submit()}
      confirmLoading={saving}
      cancelButtonProps={{ disabled: saving }}
      closable={!saving}
      keyboard={!saving}
      okText="Сохранить"
      cancelText="Отмена"
      width={700}
    >
      <Form<AnimalInput>
        form={form}
        layout="vertical"
        disabled={saving}
        initialValues={{
          ...animal,
          status: animal?.status ?? 'Ищет дом',
          breed: animal?.breed ?? '',
          imageUrl: animal?.imageUrl ?? '',
        }}
        onFinish={handleSubmit}
        onValuesChange={() => setSaveError(null)}
      >
        {saveError && (
          <Alert type="error" title={saveError} showIcon style={{ marginBottom: 16 }} />
        )}

        <Row gutter={16}>
          <Col xs={24} sm={12}>
            <Form.Item
              label="Кличка"
              name="name"
              rules={[
                {
                  required: true,
                  whitespace: true,
                  message: 'Введите кличку',
                },
                {
                  max: 100,
                  message: 'Не более 100 символов',
                },
              ]}
            >
              <Input placeholder="Бублик" />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12}>
            <Form.Item
              label="Вид"
              name="species"
              rules={[
                {
                  required: true,
                  message: 'Выберите вид животного',
                },
              ]}
            >
              <Select
                placeholder="Выберите вид"
                options={speciesOptions.map(value => ({
                  value,
                  label: value,
                }))}
              />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12}>
            <Form.Item
              label="Порода"
              name="breed"
              rules={[
                {
                  max: 100,
                  message: 'Не более 100 символов',
                },
              ]}
            >
              <Input placeholder="Корги" />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12}>
            <Form.Item
              label="Возраст в месяцах"
              name="ageMonths"
              rules={[
                {
                  required: true,
                  message: 'Введите возраст',
                },
                {
                  type: 'integer',
                  min: 0,
                  max: 360,
                  message: 'Введите целое число от 0 до 360',
                },
              ]}
            >
              <InputNumber
                placeholder="24"
                style={{ width: '100%' }}
              />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12}>
            <Form.Item
              label="Пол"
              name="gender"
              rules={[
                {
                  required: true,
                  message: 'Выберите пол',
                },
              ]}
            >
              <Select
                placeholder="Выберите пол"
                options={genderOptions.map(value => ({
                  value,
                  label: value,
                }))}
              />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12}>
            <Form.Item
              label="Статус"
              name="status"
              rules={[
                {
                  required: true,
                  message: 'Выберите статус',
                },
              ]}
            >
              <Select
                placeholder="Выберите статус"
                options={statusOptions.map(value => ({
                  value,
                  label: value,
                }))}
              />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12}>
            <Form.Item
              label="Приют"
              name="shelterId"
              rules={[
                {
                  required: true,
                  message: 'Выберите приют',
                },
                {
                  type: 'enum',
                  enum: shelters.map(item => item.id),
                  message: 'Выберите приют из списка',
                },
              ]}
            >
              <Select
                placeholder="Выберите приют"
                notFoundContent="Приютов пока нет"
                options={shelters.map(item => ({
                  value: item.id,
                  label: item.name,
                }))}
              />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12}>
            <Form.Item
              label="Куратор"
              name="curatorId"
              rules={[
                {
                  required: true,
                  message: 'Выберите куратора',
                },
                {
                  type: 'enum',
                  enum: curators.map(item => item.id),
                  message: 'Выберите куратора из списка',
                },
              ]}
            >
              <Select
                placeholder="Выберите куратора"
                notFoundContent="Кураторов пока нет"
                options={curators.map(item => ({
                  value: item.id,
                  label: item.name,
                }))}
              />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          label="Описание"
          name="description"
          rules={[
            {
              required: true,
              whitespace: true,
              message: 'Введите описание',
            },
            {
              max: 2000,
              message: 'Не более 2000 символов',
            },
          ]}
        >
          <Input.TextArea
            rows={3}
            placeholder="Расскажите о характере и привычках питомца"
            maxLength={2000}
            showCount
          />
        </Form.Item>

        <Form.Item
          label="Ссылка на фотографию"
          name="imageUrl"
          rules={[
            {
              type: 'url',
              message: 'Введите корректную ссылку',
            },
            {
              pattern: /^https:\/\//i,
              message: 'Ссылка должна начинаться с https://',
            },
          ]}
        >
          <Input placeholder="https://example.org/photo.jpg" />
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default AnimalForm
