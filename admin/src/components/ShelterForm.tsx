import { useRef, useState } from 'react'
import { Alert, Modal, Form, Input } from 'antd'
import { ApiError } from '../api/client'
import type { Shelter, ShelterInput } from '../types'

interface ShelterFormProps {
  shelter: Shelter | null
  onSave: (data: ShelterInput) => Promise<void>
  onCancel: () => void
}

function ShelterForm({ shelter, onSave, onCancel }: ShelterFormProps) {
  const [form] = Form.useForm<ShelterInput>()
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)
  const pending = useRef(false)

  async function handleSubmit(values: ShelterInput) {
    if (pending.current) return

    const data: ShelterInput = {
      name: values.name.trim(),
      address: values.address.trim(),
      phone: values.phone.trim(),
      workingHours: values.workingHours.trim(),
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
        const keys = Object.keys(data) as (keyof ShelterInput)[]
        form.setFields(
          keys
            .filter(name => error.fields[name])
            .map(name => ({ name, errors: [error.fields[name]] })),
        )
      } else {
        setSaveError('Не удалось связаться с сервером. Проверьте соединение и список приютов.')
      }
    } finally {
      pending.current = false
      setSaving(false)
    }
  }

  return (
    <Modal
      open
      title={shelter ? 'Редактировать приют' : 'Добавить приют'}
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
      width={600}
    >
      <Form<ShelterInput>
        form={form}
        layout="vertical"
        disabled={saving}
        initialValues={{ ...shelter, imageUrl: shelter?.imageUrl ?? '' }}
        onFinish={handleSubmit}
        onValuesChange={() => setSaveError(null)}
      >
        {saveError && (
          <Alert type="error" title={saveError} showIcon style={{ marginBottom: 16 }} />
        )}

        <Form.Item
          label="Название приюта"
          name="name"
          rules={[
            {
              required: true,
              whitespace: true,
              message: 'Введите название приюта',
            },
            {
              max: 100,
              message: 'Не более 100 символов',
            },
          ]}
        >
          <Input placeholder="Например, Лапка" />
        </Form.Item>

        <Form.Item
          label="Адрес"
          name="address"
          rules={[
            {
              required: true,
              whitespace: true,
              message: 'Введите адрес приюта',
            },
            {
              max: 200,
              message: 'Не более 200 символов',
            },
          ]}
        >
          <Input placeholder="ул. Ромашковая, 12" />
        </Form.Item>

        <Form.Item
          label="Телефон"
          name="phone"
          rules={[
            {
              required: true,
              message: 'Введите номер телефона',
            },
            {
              pattern: /^\+7\d{10}$/,
              message: 'Введите номер в формате +79991234567',
            },
          ]}
        >
          <Input type="tel" placeholder="+79991234567" />
        </Form.Item>

        <Form.Item
          label="График работы"
          name="workingHours"
          rules={[
            {
              required: true,
              whitespace: true,
              message: 'Введите график работы',
            },
            {
              max: 100,
              message: 'Не более 100 символов',
            },
          ]}
        >
          <Input placeholder="Ежедневно с 10:00 до 18:00" />
        </Form.Item>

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
            rows={4}
            placeholder="Расскажите о приюте"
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
          <Input placeholder="https://example.com/photo.jpg" />
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default ShelterForm
