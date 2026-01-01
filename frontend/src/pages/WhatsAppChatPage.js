import React, { useState, useEffect } from 'react';
import {
  Card,
  List,
  Input,
  Button,
  Avatar,
  Space,
  Typography,
  Spin,
  Empty,
  message,
} from 'antd';
import {
  SendOutlined,
  WhatsAppOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { whatsappAPI } from '../api/endpoints';

const { TextArea } = Input;
const { Text, Title } = Typography;

const WhatsAppChatPage = () => {
  const [chats, setChats] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState('');
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [whatsappStatus, setWhatsappStatus] = useState('disconnected');

  useEffect(() => {
    checkStatus();
    if (whatsappStatus === 'connected') {
      loadChats();
    }
  }, [whatsappStatus]);

  const checkStatus = async () => {
    try {
      const response = await whatsappAPI.status();
      setWhatsappStatus(response.data.status || 'disconnected');
    } catch (error) {
      console.error('Error checking status:', error);
    }
  };

  const loadChats = async () => {
    setLoading(true);
    try {
      const response = await whatsappAPI.getChats();
      if (response.data.chats) {
        setChats(response.data.chats);
      }
    } catch (error) {
      message.error('خطا در بارگذاری چت‌ها');
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async () => {
    if (!messageText.trim() || !selectedChat) {
      return;
    }

    setSending(true);
    try {
      await whatsappAPI.sendMessage({
        phone: selectedChat.id,
        message: messageText,
      });
      setMessageText('');
      message.success('پیام ارسال شد');
      // Add to messages
      setMessages([
        ...messages,
        {
          id: Date.now(),
          from: 'me',
          body: messageText,
          timestamp: new Date(),
        },
      ]);
    } catch (error) {
      message.error('خطا در ارسال پیام');
    } finally {
      setSending(false);
    }
  };

  if (whatsappStatus !== 'connected') {
    return (
      <div style={{ 
        direction: 'rtl', 
        fontFamily: "'Vazir', 'Arial', sans-serif",
        textAlign: 'center',
        padding: '50px'
      }}>
        <Empty
          description={
            <div>
              <Title level={4}>واتساپ متصل نیست</Title>
              <Text type="secondary">
                لطفاً ابتدا از صفحه تنظیمات به واتساپ متصل شوید
              </Text>
            </div>
          }
        />
      </div>
    );
  }

  return (
    <div style={{ direction: 'rtl', fontFamily: "'Vazir', 'Arial', sans-serif", height: '100%' }}>
      <Card>
        <div style={{ display: 'flex', height: '600px' }}>
          {/* Chat List */}
          <div style={{ width: '300px', borderLeft: '1px solid #f0f0f0', padding: '16px' }}>
            <Title level={4} style={{ marginBottom: '16px' }}>
              چت‌ها
            </Title>
            <Spin spinning={loading}>
              <List
                dataSource={chats}
                renderItem={(chat) => (
                  <List.Item
                    style={{
                      cursor: 'pointer',
                      backgroundColor: selectedChat?.id === chat.id ? '#e6f7ff' : 'transparent',
                    }}
                    onClick={() => setSelectedChat(chat)}
                  >
                    <List.Item.Meta
                      avatar={<Avatar icon={<UserOutlined />} />} />}
                      title={chat.name || chat.id}
                      description={
                        <div>
                          <Text ellipsis style={{ fontSize: '12px' }}>
                            {chat.lastMessage || 'بدون پیام'}
                          </Text>
                          {chat.unreadCount > 0 && (
                            <span style={{ 
                              backgroundColor: '#1890ff', 
                              color: 'white', 
                              borderRadius: '10px', 
                              padding: '2px 6px', 
                              fontSize: '10px',
                              marginRight: '8px'
                            }}>
                              {chat.unreadCount}
                            </span>
                          )}
                        </div>
                      }
                    />
                  </List.Item>
                )}
              />
            </Spin>
          </div>

          {/* Chat Messages */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '16px' }}>
            {selectedChat ? (
              <>
                <div style={{ 
                  borderBottom: '1px solid #f0f0f0', 
                  paddingBottom: '16px', 
                  marginBottom: '16px' 
                }}>
                  <Title level={4} style={{ margin: 0 }}>
                    {selectedChat.name || selectedChat.id}
                  </Title>
                </div>

                <div style={{ 
                  flex: 1, 
                  overflowY: 'auto', 
                  marginBottom: '16px',
                  padding: '16px',
                  backgroundColor: '#f5f5f5',
                  borderRadius: '8px'
                }}>
                  {messages.length === 0 ? (
                    <Empty description="هیچ پیامی وجود ندارد" />
                  ) : (
                    messages.map((msg) => (
                      <div
                        key={msg.id}
                        style={{
                          marginBottom: '12px',
                          textAlign: msg.from === 'me' ? 'left' : 'right',
                        }}
                      >
                        <div
                          style={{
                            display: 'inline-block',
                            padding: '8px 12px',
                            borderRadius: '12px',
                            backgroundColor: msg.from === 'me' ? '#1890ff' : '#fff',
                            color: msg.from === 'me' ? '#fff' : '#000',
                            maxWidth: '70%',
                          }}
                        >
                          {msg.body}
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <Space.Compact style={{ width: '100%' }}>
                  <TextArea
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder="پیام خود را بنویسید..."
                    rows={2}
                    onPressEnter={(e) => {
                      if (e.shiftKey) {
                        return;
                      }
                      e.preventDefault();
                      handleSendMessage();
                    }}
                  />
                  <Button
                    type="primary"
                    icon={<SendOutlined />}
                    onClick={handleSendMessage}
                    loading={sending}
                    style={{ height: 'auto' }}
                  >
                    ارسال
                  </Button>
                </Space.Compact>
              </>
            ) : (
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                height: '100%' 
              }}>
                <Empty description="یک چت را انتخاب کنید" />
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default WhatsAppChatPage;

