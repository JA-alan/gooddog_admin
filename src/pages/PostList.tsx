import React, { useState, useEffect, useRef } from 'react';
import { Table, Button, Input, Space, Card, Tag, message, Popconfirm, Avatar, Image, Typography } from 'antd';
import { PictureOutlined, DeleteOutlined, CheckCircleOutlined, CloseCircleOutlined, UserOutlined } from '@ant-design/icons';
import { getPosts, updatePost, deletePost, batchDeletePosts } from '@/api/post';
import dayjs from 'dayjs';

const { Paragraph } = Typography;

const PostList: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);
  const [params, setParams] = useState({ page: 1, limit: 10, keyword: '' });
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const requestIdRef = useRef(0);

  useEffect(() => {
    const currentRequestId = ++requestIdRef.current;
    fetchData(currentRequestId);
  }, [params]);

  const fetchData = async (requestId?: number) => {
    const targetId = requestId || requestIdRef.current;
    setLoading(true);
    try {
      const res: any = await getPosts({
        page: params.page,
        size: params.limit,
        keyword: params.keyword
      });

      if (targetId !== requestIdRef.current) return;

      console.log('📦 动态列表响应数据:', res);

      if (res.code === 200 && res.data) {
        setData(res.data.list || []);
        setTotal(res.data.total || 0);
        console.log('✅ 动态列表加载成功');
      } else {
        console.error('❌ 数据格式错误:', res);
      }
    } catch (error) {
      console.error('❌ 获取动态列表失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAudit = async (id: string, status: number) => {
    try {
      const res: any = await updatePost(id, { audit_status: status });
      if (res.code === 200) {
        message.success(status === 1 ? '已审核通过' : '已拒绝');
        fetchData();
      } else {
        message.error(res.msg || '操作失败');
      }
    } catch (error) {
      console.error('❌ 审核失败:', error);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res: any = await deletePost(id);
      if (res.code === 200) {
        message.success('删除成功');
        fetchData();
      } else {
        message.error(res.msg || '删除失败');
      }
    } catch (error) {
      console.error('❌ 删除失败:', error);
    }
  };

  const handleBatchDelete = async () => {
    if (selectedRowKeys.length === 0) return;
    try {
      const res: any = await batchDeletePosts(selectedRowKeys as string[]);
      if (res.code === 200) {
        message.success('批量删除成功');
        setSelectedRowKeys([]);
        fetchData();
      } else {
        message.error(res.msg || '批量删除失败');
      }
    } catch (error) {
      console.error('❌ 批量删除失败:', error);
    }
  };

  const columns: any[] = [
    {
      title: '发布者',
      dataIndex: ['author', 'nickname'],
      key: 'author_nickname',
      width: 150,
      align: 'center',
      render: (text: string) => (
        <Space>
          <Avatar icon={<UserOutlined />} className="bg-blue-100 text-blue-600" />
          <span className="font-medium">{text || '未知用户'}</span>
        </Space>
      ),
    },
    {
      title: '动态内容',
      dataIndex: 'content',
      key: 'content',
      width: 350,
      align: 'center',
      render: (text: string, record: any) => (
        <div className="space-y-2">
          <Paragraph ellipsis={{ rows: 2, expandable: true, symbol: '展开' }} className="mb-1 text-left">
            {text}
          </Paragraph>
          {record.images && record.images.length > 0 && (
            <div className="flex flex-wrap justify-center gap-1">
              <Image.PreviewGroup>
                {record.images.map((img: string, idx: number) => (
                  img ? (
                    <Image 
                      key={idx} 
                      src={img} 
                      width={60} 
                      height={60} 
                      className="object-cover rounded border" 
                      fallback="/assets/image-error.png"
                    />
                  ) : null
                ))}
              </Image.PreviewGroup>
            </div>
          )}
        </div>
      ),
    },
    {
      title: '互动统计',
      key: 'stats',
      width: 120,
      align: 'center',
      render: (_: any, record: any) => (
        <div className="text-xs text-gray-500 space-y-1">
          <div className="flex justify-between"><span>👍 点赞</span> <b>{record.like_count || 0}</b></div>
          <div className="flex justify-between"><span>💬 评论</span> <b>{record.comment_count || 0}</b></div>
          <div className="flex justify-between"><span>⭐ 收藏</span> <b>{record.collect_count || 0}</b></div>
        </div>
      ),
    },
    {
      title: '审核状态',
      dataIndex: 'audit_status',
      key: 'audit_status',
      width: 120,
      align: 'center',
      render: (status: number, record: any) => {
        const colors: any = {
          0: 'orange',
          1: 'green',
          2: 'red',
        };
        return <Tag color={colors[status] || 'blue'}>{record.audit_status_text || '未知'}</Tag>;
      },
    },
    {
      title: '发布时间',
      dataIndex: 'create_time',
      key: 'create_time',
      width: 160,
      align: 'center',
      render: (time: string) => dayjs(time).format('YYYY-MM-DD HH:mm'),
    },
    {
      title: '操作',
      key: 'action',
      width: 180,
      align: 'center',
      render: (_: any, record: any) => (
        <Space size="small">
          {record.audit_status === 0 && (
            <>
              <Button 
                type="link" 
                size="small" 
                className="text-green-600 p-0"
                icon={<CheckCircleOutlined />} 
                onClick={() => handleAudit(record.post_outer_id, 1)}
              >
                通过
              </Button>
              <Button 
                type="link"
                danger 
                size="small" 
                className="p-0"
                icon={<CloseCircleOutlined />} 
                onClick={() => handleAudit(record.post_outer_id, 2)}
              >
                拒绝
              </Button>
            </>
          )}
          <Popconfirm title="确定要删除这条动态吗？" onConfirm={() => handleDelete(record.post_outer_id)}>
            <Button type="link" danger icon={<DeleteOutlined />} size="small" className="p-0">删除</Button>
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
            <PictureOutlined className="text-blue-500" /> 动态管理
          </h2>
          <div className="flex gap-2">
            <Popconfirm title="确定批量删除选中的动态吗？" disabled={selectedRowKeys.length === 0} onConfirm={handleBatchDelete}>
              <Button danger disabled={selectedRowKeys.length === 0} icon={<DeleteOutlined />}>批量删除</Button>
            </Popconfirm>
            <Input.Search
              placeholder="搜索动态内容/作者"
              allowClear
              className="w-64"
              onSearch={(val) => setParams({ ...params, keyword: val, page: 1 })}
            />
          </div>
        </div>
        <Table
          rowSelection={{
            selectedRowKeys,
            onChange: (keys) => setSelectedRowKeys(keys),
          }}
          columns={columns}
          dataSource={data}
          loading={loading}
          rowKey="post_outer_id"
          pagination={{
            current: params.page,
            pageSize: params.limit,
            total: total,
            onChange: (page, limit) => setParams({ ...params, page, limit }),
            showTotal: (total) => `共 ${total} 条动态`,
          }}
        />
      </Card>
    </div>
  );
};

export default PostList;
