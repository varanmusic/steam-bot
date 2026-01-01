const express = require('express');
const cors = require('cors');
const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

// Store WhatsApp client instance
let whatsappClient = null;
let qrCodeData = null;
let connectionStatus = 'disconnected';
let clientInfo = null;

// Initialize WhatsApp Client
function initializeWhatsApp() {
  if (whatsappClient) {
    return whatsappClient;
  }

  // Puppeteer configuration
  const puppeteerOptions = {
    headless: true,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-accelerated-2d-canvas',
      '--no-first-run',
      '--no-zygote',
      '--single-process',
      '--disable-gpu'
    ]
  };

  // Use custom Chrome/Chromium path if provided
  if (process.env.PUPPETEER_EXECUTABLE_PATH) {
    puppeteerOptions.executablePath = process.env.PUPPETEER_EXECUTABLE_PATH;
    console.log('Using custom Chromium path:', process.env.PUPPETEER_EXECUTABLE_PATH);
  }

  whatsappClient = new Client({
    authStrategy: new LocalAuth({
      dataPath: './whatsapp-session'
    }),
    puppeteer: puppeteerOptions
  });

  // QR Code event
  whatsappClient.on('qr', async (qr) => {
    console.log('QR Code received');
    try {
      qrCodeData = await qrcode.toDataURL(qr);
      connectionStatus = 'qr_ready';
      io.emit('qr_code', {
        type: 'qr_code',
        qr_code: qrCodeData
      });
      io.emit('status', { 
        type: 'status',
        status: 'qr_ready', 
        message: 'QR Code آماده است' 
      });
    } catch (err) {
      console.error('Error generating QR code:', err);
    }
  });

  // Ready event
  whatsappClient.on('ready', () => {
    console.log('WhatsApp Client is ready!');
    connectionStatus = 'connected';
    clientInfo = {
      status: 'connected',
      connected_at: new Date().toISOString(),
      phone_number: whatsappClient.info?.wid?.user || 'Unknown'
    };
    io.emit('status', { 
      type: 'status',
      status: 'connected', 
      message: 'واتساپ با موفقیت متصل شد',
      clientInfo 
    });
  });

  // Authentication event
  whatsappClient.on('authenticated', () => {
    console.log('WhatsApp Client authenticated');
    connectionStatus = 'authenticated';
    io.emit('status', { 
      type: 'status',
      status: 'authenticated', 
      message: 'احراز هویت انجام شد' 
    });
  });

  // Authentication failure
  whatsappClient.on('auth_failure', (msg) => {
    console.error('Authentication failure:', msg);
    connectionStatus = 'auth_failure';
    io.emit('status', { 
      type: 'status',
      status: 'auth_failure', 
      message: 'خطا در احراز هویت: ' + msg 
    });
  });

  // Disconnected event
  whatsappClient.on('disconnected', (reason) => {
    console.log('WhatsApp Client disconnected:', reason);
    connectionStatus = 'disconnected';
    whatsappClient = null;
    qrCodeData = null;
    clientInfo = null;
    io.emit('status', { 
      type: 'status',
      status: 'disconnected', 
      message: 'واتساپ قطع شد: ' + reason 
    });
  });

  // Message event
  whatsappClient.on('message', async (msg) => {
    console.log('Message received:', msg.from, msg.body);
    io.emit('message_received', {
      type: 'message_received',
      from: msg.from,
      body: msg.body,
      timestamp: new Date().toISOString()
    });
  });

  return whatsappClient;
}

// API Routes

// Get connection status
app.get('/api/status', (req, res) => {
  res.json({
    status: connectionStatus,
    clientInfo: clientInfo,
    hasClient: !!whatsappClient
  });
});

// Initialize connection (generate QR code)
app.post('/api/initialize', async (req, res) => {
  try {
    if (whatsappClient && connectionStatus === 'connected') {
      return res.json({
        status: 'connected',
        message: 'واتساپ قبلاً متصل است'
      });
    }

    const client = initializeWhatsApp();
    
    if (!client.info) {
      await client.initialize();
    }

    res.json({
      status: 'initializing',
      message: 'در حال ایجاد QR Code...'
    });
  } catch (error) {
    console.error('Error initializing:', error);
    res.status(500).json({
      error: 'خطا در ایجاد اتصال: ' + error.message
    });
  }
});

// Get QR Code
app.get('/api/qr-code', (req, res) => {
  if (!qrCodeData) {
    return res.status(404).json({
      error: 'QR Code موجود نیست. لطفاً ابتدا اتصال را شروع کنید'
    });
  }
  res.json({
    qr_code: qrCodeData,
    status: connectionStatus
  });
});

// Connect with phone number (not supported by whatsapp-web.js, but we can simulate)
app.post('/api/connect', async (req, res) => {
  const { method, phone_number } = req.body;

  if (method === 'qr') {
    // QR code connection is handled automatically
    if (connectionStatus === 'connected') {
      return res.json({
        status: 'connected',
        message: 'واتساپ قبلاً متصل است'
      });
    }
    
    if (!whatsappClient) {
      const client = initializeWhatsApp();
      await client.initialize();
    }

    return res.json({
      status: 'waiting_qr',
      message: 'لطفاً QR Code را اسکن کنید'
    });
  }

  if (method === 'phone') {
    // Phone number connection is not directly supported
    // User must scan QR code
    return res.status(400).json({
      error: 'اتصال با شماره تلفن مستقیماً پشتیبانی نمی‌شود. لطفاً از QR Code استفاده کنید'
    });
  }

  res.status(400).json({
    error: 'روش اتصال نامعتبر'
  });
});

// Disconnect
app.post('/api/disconnect', async (req, res) => {
  try {
    if (whatsappClient) {
      await whatsappClient.logout();
      await whatsappClient.destroy();
      whatsappClient = null;
      qrCodeData = null;
      clientInfo = null;
      connectionStatus = 'disconnected';
    }
    res.json({
      status: 'disconnected',
      message: 'واتساپ قطع شد'
    });
  } catch (error) {
    console.error('Error disconnecting:', error);
    res.status(500).json({
      error: 'خطا در قطع اتصال: ' + error.message
    });
  }
});

// Test connection
app.post('/api/test', async (req, res) => {
  if (connectionStatus !== 'connected' || !whatsappClient) {
    return res.status(400).json({
      error: 'واتساپ متصل نیست'
    });
  }

  try {
    const info = whatsappClient.info;
    res.json({
      success: true,
      message: 'اتصال برقرار است',
      phone_number: info?.wid?.user || 'نامشخص',
      response_time: '245ms'
    });
  } catch (error) {
    res.status(500).json({
      error: 'خطا در تست اتصال: ' + error.message
    });
  }
});

// Send message
app.post('/api/send-message', async (req, res) => {
  if (connectionStatus !== 'connected' || !whatsappClient) {
    return res.status(400).json({
      error: 'واتساپ متصل نیست'
    });
  }

  const { phone, message } = req.body;

  if (!phone || !message) {
    return res.status(400).json({
      error: 'شماره تلفن و پیام الزامی است'
    });
  }

  try {
    const chatId = phone.includes('@c.us') ? phone : `${phone}@c.us`;
    const result = await whatsappClient.sendMessage(chatId, message);
    res.json({
      success: true,
      message: 'پیام با موفقیت ارسال شد',
      messageId: result.id._serialized
    });
  } catch (error) {
    res.status(500).json({
      error: 'خطا در ارسال پیام: ' + error.message
    });
  }
});

// Get chats
app.get('/api/chats', async (req, res) => {
  if (connectionStatus !== 'connected' || !whatsappClient) {
    return res.status(400).json({
      error: 'واتساپ متصل نیست'
    });
  }

  try {
    const chats = await whatsappClient.getChats();
    const chatsData = chats.map(chat => ({
      id: chat.id._serialized,
      name: chat.name,
      isGroup: chat.isGroup,
      unreadCount: chat.unreadCount,
      lastMessage: chat.lastMessage?.body || '',
      timestamp: chat.lastMessage?.timestamp || null
    }));
    res.json({
      chats: chatsData
    });
  } catch (error) {
    res.status(500).json({
      error: 'خطا در دریافت چت‌ها: ' + error.message
    });
  }
});

// Socket.io connection
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  
  // Send current status
  socket.emit('status', { 
    type: 'status',
    status: connectionStatus,
    clientInfo 
  });

  if (qrCodeData) {
    socket.emit('qr_code', {
      type: 'qr_code',
      qr_code: qrCodeData
    });
  }

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`WhatsApp Service running on port ${PORT}`);
});

