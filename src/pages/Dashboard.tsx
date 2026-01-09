import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Statistic, Spin, List, Avatar, Tag } from 'antd';
import { UserOutlined, HeartOutlined, CalendarOutlined, PictureOutlined } from '@ant-design/icons';
import ReactECharts from 'echarts-for-react';
import { getDashboardData } from '@/api/dashboard';
import dayjs from 'dayjs';

const Dashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    console.log('🔄 正在获取仪表盘数据...');
    try {
      const res = await getDashboardData();
      console.log('📦 仪表盘响应数据:', res);
      
      if (res.code === 200 && res.data) {
        setData(res.data);
        console.log('✅ 仪表盘数据加载成功', res.data);
      } else {
        console.error('❌ 数据格式错误:', res);
      }
    } catch (error) {
      console.error('❌ 获取仪表盘数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="h-full flex items-center justify-center p-20"><Spin size="large" /></div>;
  if (!data) return <div className="h-full flex items-center justify-center p-20">暂无数据</div>;

  const stats = [
    { 
      title: '总用户数', 
      value: data?.user_stats?.total || 0, 
      icon: <UserOutlined className="text-blue-500" />, 
      color: '#1890ff',
      desc: `今日新增: ${data?.user_stats?.today || 0} | 本周: ${data?.user_stats?.week || 0}`
    },
    { 
      title: '宠物总数', 
      value: data?.pet_stats?.total || 0, 
      icon: <HeartOutlined className="text-pink-500" />, 
      color: '#eb2f96',
      desc: '平台注册活跃宠物'
    },
    { 
      title: '进行中活动', 
      value: data?.activity_stats?.ongoing || 0, 
      icon: <CalendarOutlined className="text-green-500" />, 
      color: '#52c41a',
      desc: `总活动数: ${data?.activity_stats?.total || 0}`
    },
    { 
      title: '动态总数', 
      value: data?.post_stats?.total || 0, 
      icon: <PictureOutlined className="text-purple-500" />, 
      color: '#722ed1',
      desc: `待审核动态: ${data?.post_stats?.pending_audit || 0}`
    },
  ];

  const trendDates = data?.daily_trend?.map((item: any) => item.date) || [];
  const trendNewUsers = data?.daily_trend?.map((item: any) => item.new_users) || [];
  const trendNewPosts = data?.daily_trend?.map((item: any) => item.new_posts) || [];

  const chartOption = {
    title: { text: '最近 7 天数据趋势' },
    tooltip: { trigger: 'axis' },
    legend: { data: ['新增用户', '新增动态'] },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: { 
      type: 'category', 
      boundaryGap: false, 
      data: trendDates.length > 0 ? trendDates : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    },
    yAxis: { type: 'value' },
    series: [
      {
        name: '新增用户',
        type: 'line',
        smooth: true,
        data: trendNewUsers.length > 0 ? trendNewUsers : [0, 0, 0, 0, 0, 0, 0],
      },
      {
        name: '新增动态',
        type: 'line',
        smooth: true,
        data: trendNewPosts.length > 0 ? trendNewPosts : [0, 0, 0, 0, 0, 0, 0],
      },
    ],
  };

  return (
    <div className="space-y-6">
      <Row gutter={[16, 16]}>
        {stats.map((item, index) => (
          <Col xs={24} sm={12} md={6} key={index}>
            <Card 
              hoverable 
              className="shadow-sm border-none"
              styles={{ body: { height: 130, display: 'flex', flexDirection: 'column', justifyContent: 'center' } }}
            >
              <Statistic
                title={item.title}
                value={item.value}
                prefix={item.icon}
                valueStyle={{ color: item.color, fontWeight: 'bold' }}
              />
              <div className="mt-2 text-xs text-gray-400">
                {item.desc}
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[16, 16]}>
        <Col span={16}>
          <Card className="shadow-sm border-none" title="增长趋势趋势">
            <ReactECharts option={chartOption} style={{ height: '400px' }} />
          </Card>
        </Col>
        <Col span={8}>
          <Card 
            title="最新动态" 
            className="shadow-sm border-none" 
            extra={<a href="/posts">更多</a>} 
            styles={{ body: { height: 400, overflow: 'auto' } }}
          >
            <List
              itemLayout="horizontal"
              dataSource={data?.recent_posts || data?.post_stats?.recent_list || data?.latest_posts || []}
              renderItem={(item: any) => (
                <List.Item>
                  <List.Item.Meta
                    avatar={<Avatar src={item.author?.avatar || item.user_avatar} icon={<UserOutlined />} />}
                    title={
                      <span>
                        {item.author?.nickname || item.user_nickname || '未知用户'} 
                        <Tag color="blue" className="ml-2">{item.type || '动态'}</Tag>
                      </span>
                    }
                    description={
                      <div className="line-clamp-2 text-xs text-gray-500">
                        {item.content}
                      </div>
                    }
                  />
                  <div className="text-[10px] text-gray-400 whitespace-nowrap">
                    {dayjs(item.create_time).format('MM-DD HH:mm')}
                  </div>
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
