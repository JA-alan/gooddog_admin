import React, { useState, useEffect } from 'react';
import { Table, Button, Card, Modal, message, Popconfirm, Descriptions, Badge, Space, Typography, Tag, Pagination } from 'antd';
import { FileTextOutlined, DeleteOutlined, EyeOutlined, InfoCircleOutlined, FolderOpenOutlined } from '@ant-design/icons';
import { getLogs, readLogFile, clearLogs } from '@/api/log';
import { getSystemInfo } from '@/api/system';

const { Text } = Typography;

const LogList: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState([]);
  const [logDir, setLogDir] = useState('');
  const [systemInfo, setSystemInfo] = useState<any>(null);
  
  // 详情弹窗相关状态
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [logLines, setLogLines] = useState<any[]>([]);
  const [logLoading, setLogLoading] = useState(false);
  const [currentFile, setCurrentFile] = useState('');
  const [logPagination, setLogPagination] = useState({ page: 1, size: 100, total: 0 });

  useEffect(() => {
    fetchLogs();
    fetchSystemInfo();
  }, []);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const res: any = await getLogs({});
      if (res.code === 200 && res.data) {
        setLogs(res.data.files || []);
        setLogDir(res.data.log_dir || '');
      }
    } catch (error) {
      console.error('❌ 获取日志列表失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSystemInfo = async () => {
    try {
      const res: any = await getSystemInfo();
      const info = res.data || res;
      setSystemInfo(info);
    } catch (error) {
      console.error('❌ 获取系统信息失败:', error);
    }
  };

  const fetchLogDetail = async (filename: string, page: number = 1) => {
    setLogLoading(true);
    try {
      const res: any = await readLogFile({ 
        filename, 
        page, 
        size: logPagination.size 
      });
      
      if (res.code === 200 && res.data) {
        setLogLines(res.data.lines || []);
        setLogPagination({
          page: res.data.page,
          size: res.data.size,
          total: res.data.total_lines
        });
      }
    } catch (error) {
      message.error('读取日志详情失败');
    } finally {
      setLogLoading(false);
    }
  };

  const handleReadLog = (filename: string) => {
    setCurrentFile(filename);
    setIsModalOpen(true);
    fetchLogDetail(filename, 1);
  };

  const handleClearLogs = async () => {
    try {
      const res: any = await clearLogs();
      if (res.code === 200) {
        message.success(res.msg || '日志已清理');
        fetchLogs();
      }
    } catch (error) {
      message.error('清理失败');
    }
  };

  // 根据日志级别返回颜色
  const getLevelColor = (level: string) => {
    switch (level?.toUpperCase()) {
      case 'ERROR': return 'text-red-500';
      case 'WARNING': return 'text-yellow-500';
      case 'INFO': return 'text-green-400';
      case 'DEBUG': return 'text-blue-400';
      default: return 'text-gray-300';
    }
  };

  const columns: any[] = [
    {
      title: '日志文件名',
      dataIndex: 'filename',
      key: 'filename',
      align: 'center',
      render: (text: string) => (
        <Space>
          <FileTextOutlined className="text-blue-400" />
          <Text strong>{text}</Text>
        </Space>
      ),
    },
    {
      title: '文件大小',
      dataIndex: 'size_human',
      key: 'size_human',
      width: 120,
      align: 'center',
    },
    {
      title: '最后修改时间',
      dataIndex: 'modify_time',
      key: 'modify_time',
      width: 200,
      align: 'center',
    },
    {
      title: '操作',
      key: 'action',
      width: 100,
      align: 'center',
      render: (_: any, record: any) => (
        <Button 
          type="link" 
          icon={<EyeOutlined />} 
          onClick={() => handleReadLog(record.filename)}
          className="p-0"
        >
          查看内容
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Card title={<span><InfoCircleOutlined className="mr-2 text-blue-500" />系统运行信息</span>} className="shadow-sm border-none">
        <Descriptions bordered size="small" column={{ xxl: 4, xl: 3, lg: 3, md: 2, sm: 1, xs: 1 }}>
          <Descriptions.Item label="系统版本">{systemInfo?.os_version || '-'}</Descriptions.Item>
          <Descriptions.Item label="Node 版本">{systemInfo?.node_version || '-'}</Descriptions.Item>
          <Descriptions.Item label="运行时间">{systemInfo?.uptime || '-'}</Descriptions.Item>
          <Descriptions.Item label="内存使用">
            <Badge status="processing" text={`${systemInfo?.memory_usage || '-'}`} />
          </Descriptions.Item>
          <Descriptions.Item label="CPU 架构">{systemInfo?.cpu_arch || '-'}</Descriptions.Item>
          <Descriptions.Item label="环境">{import.meta.env.MODE}</Descriptions.Item>
        </Descriptions>
      </Card>

      <Card
        title={
          <div className="flex flex-col gap-1">
            <span><FileTextOutlined className="mr-2 text-blue-500" />系统日志</span>
            {logDir && (
              <div className="text-xs font-normal text-gray-400 flex items-center gap-1">
                <FolderOpenOutlined /> 位置: {logDir}
              </div>
            )}
          </div>
        }
        className="shadow-sm border-none"
        extra={
          <Popconfirm title="确定要清空所有日志吗？" onConfirm={handleClearLogs}>
            <Button danger icon={<DeleteOutlined />}>清理日志</Button>
          </Popconfirm>
        }
      >
        <Table
          columns={columns}
          dataSource={logs}
          loading={loading}
          rowKey="filename"
          pagination={{
            size: 'small',
            pageSize: 10,
            showTotal: (total) => `共 ${total} 个日志文件`,
          }}
        />
      </Card>

      <Modal
        title={
          <div className="flex justify-between items-center pr-8">
            <Space>
              <FileTextOutlined />
              <span>日志详情: {currentFile}</span>
            </Space>
          </div>
        }
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={[
          <div key="footer" className="flex justify-between items-center">
            <Pagination
              size="small"
              current={logPagination.page}
              pageSize={logPagination.size}
              total={logPagination.total}
              onChange={(page) => fetchLogDetail(currentFile, page)}
              showSizeChanger={false}
              showTotal={(total) => `共 ${total} 行`}
            />
            <Button onClick={() => setIsModalOpen(false)}>关闭</Button>
          </div>
        ]}
        width={1200}
      >
        <div className="bg-gray-900 rounded p-2 overflow-auto max-h-[65vh] font-mono text-xs shadow-inner">
          {logLoading ? (
            <div className="text-blue-400 p-4">🚀 正在极速读取日志内容...</div>
          ) : logLines.length > 0 ? (
            <div className="flex flex-col">
              {logLines.map((line, index) => (
                <div key={index} className="flex gap-2 hover:bg-gray-800 px-2 py-0.5 transition-colors group">
                  <span className="text-gray-600 select-none w-10 text-right">
                    {(logPagination.page - 1) * logPagination.size + index + 1}
                  </span>
                  {line.timestamp && (
                    <span className="text-gray-500 select-none whitespace-nowrap">
                      [{line.timestamp}]
                    </span>
                  )}
                  {line.level && line.level !== 'OTHER' && (
                    <span className={`font-bold select-none w-16 ${getLevelColor(line.level)}`}>
                      {line.level}
                    </span>
                  )}
                  <span className={`whitespace-pre-wrap break-all ${getLevelColor(line.level)}`}>
                    {line.content}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-gray-500 p-4 italic">文件内容为空</div>
          )}
        </div>
      </Modal>
    </div>
  );
};

export default LogList;
