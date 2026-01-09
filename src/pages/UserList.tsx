import React, { useState, useEffect } from 'react';
import { Table, Button, Input, Space, Card, Tag, Modal, Form, Select, message, Popconfirm } from 'antd';
import { EditOutlined, DeleteOutlined, UserOutlined } from '@ant-design/icons';
import { getUsers, updateUser, deleteUser } from '@/api/user';
import dayjs from 'dayjs';

const UserList: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);
  const [params, setParams] = useState({ page: 1, limit: 10, keyword: '' });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    fetchData();
  }, [params]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res: any = await getUsers({
        page: params.page,
        size: params.limit,
        keyword: params.keyword
      });
      
      console.log('📦 用户列表响应数据:', res);
      
      // 后端返回格式: { code: 200, msg: "success", data: { list: [...], total: 100 } }
      if (res.code === 200 && res.data) {
        setData(res.data.list || []);
        setTotal(res.data.total || 0);
        console.log('✅ 用户列表加载成功');
      } else {
        console.error('❌ 数据格式错误:', res);
      }
    } catch (error) {
      console.error('❌ 获取用户列表失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (record: any) => {
    setEditingUser(record);
    form.setFieldsValue(record);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    try {
      const res: any = await deleteUser(id);
      if (res.code === 200) {
        message.success(res.msg || '删除成功');
        fetchData();
      } else {
        message.error(res.msg || '删除失败');
      }
    } catch (error) {
      console.error('❌ 删除用户失败:', error);
      message.error('删除失败');
    }
  };

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields();
      const res: any = await updateUser(editingUser.user_outer_id, values);
      if (res.code === 200) {
        message.success(res.msg || '更新成功');
        setIsModalOpen(false);
        fetchData();
      } else {
        message.error(res.msg || '更新失败');
      }
    } catch (error) {
      console.error('❌ 更新用户失败:', error);
      message.error('更新失败');
    }
  };

  const columns: any[] = [
    {
      title: '用户信息',
      dataIndex: 'nickname',
      key: 'nickname',
      align: 'center',
      render: (text: string, record: any) => (
        <div>
          <div className="font-bold">{text}</div>
          <div className="text-xs text-gray-400">ID: {record.user_outer_id}</div>
        </div>
      ),
    },
    {
      title: '性别',
      dataIndex: 'gender_text',
      key: 'gender_text',
      align: 'center',
      render: (text: string) => text || '未知',
    },
    {
      title: '会员类型',
      dataIndex: 'member_type',
      key: 'member_type',
      align: 'center',
      render: (type: string) => (
        <Tag color={type?.includes('高级') ? 'gold' : 'blue'}>
          {type || '普通会员'}
        </Tag>
      ),
    },
    {
      title: '宠物数量',
      dataIndex: 'pet_count',
      key: 'pet_count',
      align: 'center',
      render: (count: number) => count || 0,
    },
    {
      title: '注册时间',
      dataIndex: 'create_time',
      key: 'create_time',
      align: 'center',
      render: (time: string) => dayjs(time).format('YYYY-MM-DD HH:mm'),
    },
    {
      title: '操作',
      key: 'action',
      align: 'center',
      render: (_: any, record: any) => (
        <Space size="middle">
          <Button type="primary" ghost icon={<EditOutlined />} onClick={() => handleEdit(record)}>编辑</Button>
          <Popconfirm
            title="确定要删除该用户吗？"
            onConfirm={() => handleDelete(record.user_outer_id)}
            okText="确定"
            cancelText="取消"
          >
            <Button danger icon={<DeleteOutlined />}>删除</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Card className="shadow-sm border-none">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <UserOutlined /> 用户管理
          </h2>
          <Input.Search
            placeholder="搜索昵称/ID"
            allowClear
            className="w-64"
            onSearch={(val) => setParams({ ...params, keyword: val, page: 1 })}
          />
        </div>
        <Table
          columns={columns}
          dataSource={data}
          loading={loading}
          rowKey="user_outer_id"
          pagination={{
            current: params.page,
            pageSize: params.limit,
            total: total,
            onChange: (page, limit) => setParams({ ...params, page, limit }),
            showSizeChanger: true,
            showTotal: (total) => `共 ${total} 条`,
          }}
        />
      </Card>

      <Modal
        title="编辑用户信息"
        open={isModalOpen}
        onOk={handleModalOk}
        onCancel={() => setIsModalOpen(false)}
        destroyOnClose
      >
        <Form form={form} layout="vertical" className="mt-4">
          <Form.Item name="nickname" label="昵称" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="gender" label="性别">
            <Select>
              <Select.Option value={0}>未知</Select.Option>
              <Select.Option value={1}>男</Select.Option>
              <Select.Option value={2}>女</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="member_type" label="会员类型">
            <Select>
              <Select.Option value="普通会员">普通会员</Select.Option>
              <Select.Option value="高级会员">高级会员</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default UserList;
