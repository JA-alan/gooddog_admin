import React, { useState, useEffect, useRef } from 'react';
import { Table, Button, Input, Space, Card, Tag, Modal, Form, Select, message, Popconfirm, Avatar, Badge } from 'antd';
import { CalendarOutlined, EditOutlined, DeleteOutlined, TeamOutlined, UserOutlined } from '@ant-design/icons';
import { getActivities, updateActivity, deleteActivity, getActivitySignups } from '@/api/activity';
import dayjs from 'dayjs';

const ActivityList: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);
  const [params, setParams] = useState({ page: 1, limit: 10, keyword: '' });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSignupModalOpen, setIsSignupModalOpen] = useState(false);
  const [editingActivity, setEditingActivity] = useState<any>(null);
  const [signups, setSignups] = useState([]);
  const [signupLoading, setSignupLoading] = useState(false);
  const [form] = Form.useForm();
  const requestIdRef = useRef(0);

  useEffect(() => {
    const currentRequestId = ++requestIdRef.current;
    fetchData(currentRequestId);
  }, [params]);

  const fetchData = async (requestId?: number) => {
    const targetId = requestId || requestIdRef.current;
    setLoading(true);
    try {
      const res: any = await getActivities({
        page: params.page,
        size: params.limit,
        keyword: params.keyword
      });

      if (targetId !== requestIdRef.current) return;

      console.log('📦 活动列表响应数据:', res);

      if (res.code === 200 && res.data) {
        setData(res.data.list || []);
        setTotal(res.data.total || 0);
        console.log('✅ 活动列表加载成功');
      } else {
        console.error('❌ 数据格式错误:', res);
      }
    } catch (error) {
      console.error('❌ 获取活动列表失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (record: any) => {
    setEditingActivity(record);
    form.setFieldsValue(record);
    setIsModalOpen(true);
  };

  const handleViewSignups = async (record: any) => {
    setEditingActivity(record);
    setIsSignupModalOpen(true);
    setSignupLoading(true);
    try {
      const res: any = await getActivitySignups(record.activity_outer_id);
      // 根据接口文档，这里可能也需要处理 res.data.list
      if (res.code === 200) {
        setSignups(res.data?.list || res.data || []);
      }
    } catch (error) {
      console.error('❌ 获取报名列表失败:', error);
    } finally {
      setSignupLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res: any = await deleteActivity(id);
      if (res.code === 200) {
        message.success(res.msg || '删除成功');
        fetchData();
      } else {
        message.error(res.msg || '删除失败');
      }
    } catch (error) {
      console.error('❌ 删除活动失败:', error);
      message.error('删除失败');
    }
  };

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields();
      const res: any = await updateActivity(editingActivity.activity_outer_id, values);
      if (res.code === 200) {
        message.success(res.msg || '更新成功');
        setIsModalOpen(false);
        fetchData();
      } else {
        message.error(res.msg || '更新失败');
      }
    } catch (error) {
      console.error('❌ 更新活动失败:', error);
      message.error('更新失败');
    }
  };

  const columns: any[] = [
    {
      title: '活动信息',
      dataIndex: 'title',
      key: 'title',
      width: 300,
      align: 'center',
      render: (text: string, record: any) => (
        <div className="space-y-1">
          <div className="font-bold text-blue-600">{text}</div>
          <div className="text-xs text-gray-400 flex items-center justify-center gap-1">
            <UserOutlined /> 发起人: {record.creator?.nickname || '未知'}
          </div>
        </div>
      ),
    },
    {
      title: '活动时间',
      dataIndex: 'start_time',
      key: 'time',
      width: 280,
      align: 'center',
      render: (_: any, record: any) => (
        <div className="text-xs">
          <div>起: {dayjs(record.start_time).format('YYYY-MM-DD HH:mm')}</div>
          <div>止: {dayjs(record.end_time).format('YYYY-MM-DD HH:mm')}</div>
        </div>
      ),
    },
    {
      title: '参与人数',
      dataIndex: 'current_participants',
      key: 'participants',
      align: 'center',
      render: (count: number, record: any) => (
        <Space direction="vertical" size={0}>
          <Badge 
            count={`${count || 0} / ${record.max_participants || '∞'}`} 
            overflowCount={999} 
            color={(count || 0) >= (record.max_participants || 999) ? 'red' : 'green'}
          />
        </Space>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      align: 'center',
      render: (status: number, record: any) => {
        const colors: any = {
          1: 'processing',
          2: 'default',
          3: 'error',
        };
        return <Tag color={colors[status] || 'blue'}>{record.status_text || '未知'}</Tag>;
      },
    },
    {
      title: '发布时间',
      dataIndex: 'create_time',
      key: 'create_time',
      align: 'center',
      render: (time: string) => dayjs(time).format('MM-DD HH:mm'),
    },
    {
      title: '操作',
      key: 'action',
      align: 'center',
      render: (_: any, record: any) => (
        <Space size="small">
          <Button type="primary" ghost size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)}>编辑</Button>
          <Button size="small" icon={<TeamOutlined />} onClick={() => handleViewSignups(record)}>名单</Button>
          <Popconfirm title="确定删除活动？" onConfirm={() => handleDelete(record.activity_outer_id)}>
            <Button danger size="small" icon={<DeleteOutlined />}>删除</Button>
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
            <CalendarOutlined /> 活动管理
          </h2>
          <Input.Search
            placeholder="搜索活动名称/发起人"
            allowClear
            className="w-64"
            onSearch={(val) => setParams({ ...params, keyword: val, page: 1 })}
          />
        </div>
        <Table
          columns={columns}
          dataSource={data}
          loading={loading}
          rowKey="activity_outer_id"
          pagination={{
            current: params.page,
            pageSize: params.limit,
            total: total,
            onChange: (page, limit) => setParams({ ...params, page, limit }),
            showTotal: (total) => `共 ${total} 个活动`,
          }}
        />
      </Card>

      <Modal
        title="编辑活动信息"
        open={isModalOpen}
        onOk={handleModalOk}
        onCancel={() => setIsModalOpen(false)}
        width={500}
        destroyOnClose
      >
        <Form form={form} layout="vertical" className="mt-4">
          <Form.Item name="title" label="活动标题" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="max_participants" label="最大人数限制 (留空或0为不限)">
            <Input type="number" placeholder="例如: 50" />
          </Form.Item>
          <Form.Item name="status" label="活动状态">
            <Select>
              <Select.Option value={1}>进行中</Select.Option>
              <Select.Option value={2}>已结束</Select.Option>
              <Select.Option value={3}>已取消</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title={`报名名单 - ${editingActivity?.title || ''}`}
        open={isSignupModalOpen}
        onCancel={() => setIsSignupModalOpen(false)}
        footer={null}
        width={500}
      >
        <Table
          dataSource={signups}
          loading={signupLoading}
          rowKey="user_outer_id"
          size="small"
          columns={[
            {
              title: '用户',
              dataIndex: 'nickname',
              render: (text, record: any) => (
                <Space>
                  <Avatar src={record.avatar_url} size="small" icon={<UserOutlined />} />
                  <span>{text}</span>
                </Space>
              ),
            },
            {
              title: '联系方式',
              dataIndex: 'phone',
              render: (val) => val || '未提供',
            },
            {
              title: '报名时间',
              dataIndex: 'create_time',
              render: (time) => dayjs(time).format('MM-DD HH:mm'),
            },
          ]}
        />
      </Modal>
    </div>
  );
};

export default ActivityList;
