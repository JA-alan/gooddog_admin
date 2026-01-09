import React, { useState, useEffect, useRef } from 'react';
import { Table, Button, Input, Space, Card, Tag, Modal, Form, Select, message, Popconfirm, Avatar } from 'antd';
import { HeartOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { getPets, updatePet, deletePet } from '@/api/pet';
import dayjs from 'dayjs';

const PetList: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);
  const [params, setParams] = useState({ page: 1, limit: 10, keyword: '' });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPet, setEditingPet] = useState<any>(null);
  const [form] = Form.useForm();
  const requestIdRef = useRef(0);

  useEffect(() => {
    // 使用请求ID来忽略过时的请求
    const currentRequestId = ++requestIdRef.current;
    fetchData(currentRequestId);
  }, [params]);

  const fetchData = async (requestId?: number) => {
    const targetId = requestId || requestIdRef.current;
    setLoading(true);
    try {
      const res: any = await getPets({
        page: params.page,
        size: params.limit,
        keyword: params.keyword
      });
      
      // 检查是否是最新的请求
      if (targetId !== requestIdRef.current) {
        console.log('⏭️ 忽略过时的请求响应');
        return;
      }
      
      console.log('📦 宠物列表响应数据:', res);
      
      // 后端返回格式: { code: 200, msg: "success", data: { list: [...], total: 100 } }
      if (res.code === 200 && res.data) {
        setData(res.data.list || []);
        setTotal(res.data.total || 0);
        console.log('✅ 宠物列表加载成功');
      } else {
        console.error('❌ 数据格式错误:', res);
      }
    } catch (error) {
      console.error('❌ 获取宠物列表失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (record: any) => {
    setEditingPet(record);
    form.setFieldsValue({
      ...record,
      // 兼容接口中的 type 字段到表单的 species 逻辑（如果需要保持一致）
      species: record.type
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    try {
      const res: any = await deletePet(id);
      if (res.code === 200) {
        message.success(res.msg || '删除成功');
        fetchData();
      } else {
        message.error(res.msg || '删除失败');
      }
    } catch (error) {
      console.error('❌ 删除宠物失败:', error);
      message.error('删除失败');
    }
  };

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields();
      const res: any = await updatePet(editingPet.pet_outer_id, values);
      if (res.code === 200) {
        message.success(res.msg || '更新成功');
        setIsModalOpen(false);
        fetchData();
      } else {
        message.error(res.msg || '更新失败');
      }
    } catch (error) {
      console.error('❌ 更新宠物失败:', error);
      message.error('更新失败');
    }
  };

  const columns: any[] = [
    {
      title: '宠物信息',
      dataIndex: 'name',
      key: 'name',
      align: 'center',
      render: (text: string, record: any) => (
        <Space>
          <Avatar 
            src={record.avatar} 
            size={40} 
            className="border border-gray-100"
            icon={<HeartOutlined />}
          />
          <div className="text-left">
            <div className="font-bold">{text}</div>
            <div className="text-xs text-gray-400">ID: {record.pet_outer_id}</div>
          </div>
        </Space>
      ),
    },
    {
      title: '种类',
      dataIndex: 'type',
      key: 'type',
      align: 'center',
      render: (type: string) => {
        const isCat = type?.includes('猫');
        const isDog = type?.includes('狗');
        return (
          <Tag color={isCat ? 'orange' : isDog ? 'blue' : 'purple'}>
            {type || '未知'}
          </Tag>
        );
      },
    },
    {
      title: '品种',
      dataIndex: 'breed',
      key: 'breed',
      align: 'center',
    },
    {
      title: '年龄',
      dataIndex: 'age',
      key: 'age',
      align: 'center',
    },
    {
      title: '性别',
      dataIndex: 'gender',
      key: 'gender',
      align: 'center',
      render: (gender: string) => {
        if (gender === 'male' || gender === '公') return <span className="text-blue-500">♂️ 公</span>;
        if (gender === 'female' || gender === '母') return <span className="text-pink-500">♀️ 母</span>;
        return <span className="text-gray-400">未知</span>;
      },
    },
    {
      title: '主人',
      dataIndex: ['owner', 'nickname'],
      key: 'owner_nickname',
      align: 'center',
      render: (text: string) => text || <span className="text-gray-300">无主人</span>,
    },
    {
      title: '发布时间',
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
          <Popconfirm title="确定要删除该宠物吗？" onConfirm={() => handleDelete(record.pet_outer_id)}>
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
            <HeartOutlined /> 宠物管理
          </h2>
          <Input.Search
            placeholder="搜索宠物名/种类/品种"
            allowClear
            className="w-64"
            onSearch={(val) => setParams({ ...params, keyword: val, page: 1 })}
          />
        </div>
        <Table
          columns={columns}
          dataSource={data}
          loading={loading}
          rowKey="pet_outer_id"
          pagination={{
            current: params.page,
            pageSize: params.limit,
            total: total,
            onChange: (page, limit) => setParams({ ...params, page, limit }),
            showTotal: (total) => `共 ${total} 个宠物`,
          }}
        />
      </Card>

      <Modal
        title="编辑宠物信息"
        open={isModalOpen}
        onOk={handleModalOk}
        onCancel={() => setIsModalOpen(false)}
        destroyOnClose
      >
        <Form form={form} layout="vertical" className="mt-4">
          <Form.Item name="name" label="昵称" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="type" label="种类" rules={[{ required: true }]}>
            <Select>
              <Select.Option value="狗">狗狗</Select.Option>
              <Select.Option value="猫">猫猫</Select.Option>
              <Select.Option value="其他">其他</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="breed" label="品种">
            <Input />
          </Form.Item>
          <Form.Item name="age" label="年龄">
            <Input />
          </Form.Item>
          <Form.Item name="gender" label="性别">
            <Select>
              <Select.Option value="公">公</Select.Option>
              <Select.Option value="母">母</Select.Option>
              <Select.Option value="">未知</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default PetList;
