const mineflayer = require('mineflayer');
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Web Server giữ bot thức
app.get('/', (req, res) => {
  res.send('Bot treo Aternos đang chạy 24/7!');
});
app.listen(PORT, () => {
  console.log(`Web chạy tại port ${PORT}`);
});

// Cấu hình Bot vào server Minecraft
const botOptions = {
  host: 'vitduck.aternos.me', // SỬA IP SERVER CỦA BẠN TẠI ĐÂY
  port: 25565,
  username: 'BotAFK247', 
  version: '1.20.1' // Chỉnh đúng phiên bản Minecraft của server bạn nhé
};

let bot;

function createBot() {
  bot = mineflayer.createBot(botOptions);

  bot.on('spawn', () => {
    console.log('Bot đã kết nối vào game thành công!');
    setInterval(() => {
      if (bot.entity) {
        bot.look(Math.random() * Math.PI * 2, (Math.random() - 0.5) * Math.PI);
      }
    }, 10000);
  });

  bot.on('end', () => {
    console.log('Mất kết nối. Đang kết nối lại sau 30 giây...');
    setTimeout(createBot, 30000);
  });

  bot.on('error', (err) => console.log('Lỗi:', err.message));
}

createBot();
