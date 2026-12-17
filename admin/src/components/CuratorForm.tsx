import { Modal, Form, Input } from 'antd'
import type { Curator, CuratorInput } from '../types'

interface CuratorFormProps {
  curator: Curator | null
  onSave: (data: CuratorInput) => void
  onCancel: () => void
}

function CuratorForm({ curator, onSave, onCancel }: CuratorFormProps) {
  const [form] = Form.useForm<CuratorInput>()

  function handleSubmit(values: CuratorInput) {
    onSave({
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      description: values.description.trim(),
      imageUrl: values.imageUrl?.trim() || null,
    })
  }

  return (
    <Modal
      open
      title={curator ? 'Редактировать куратора' : 'Добавить куратора'}
      onCancel={onCancel}
      onOk={() => form.submit()}
      okText="Сохранить"
      cancelText="Отмена"
      width={600}
    >
      <Form<CuratorInput>
        form={form}
        layout="vertical"
        initialValues={{ ...curator, imageUrl: curator?.imageUrl ?? '' }}
        onFinish={handleSubmit}
      >
        <Form.Item
          label="Имя и фамилия"
          name="name"
          rules={[
            {
              required: true,
              whitespace: true,
              message: 'Введите имя и фамилию',
            },
            {
              max: 100,
              message: 'Не более 100 символов',
            },
          ]}
        >
          <Input placeholder="Анна Смирнова" />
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
          label="Электронная почта"
          name="email"
          rules={[
            {
              required: true,
              message: 'Введите электронную почту',
            },
            {
              type: 'email',
              message: 'Введите адрес в формате anna@example.org',
            },
            {
              max: 254,
              message: 'Не более 254 символов',
            },
          ]}
        >
          <Input type="email" placeholder="anna@example.org" />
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
            placeholder="Расскажите, чем куратор помогает животным"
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

export default CuratorForm