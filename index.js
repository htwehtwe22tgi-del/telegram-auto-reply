const TelegramBot = require('node-telegram-bot-api');

const token = process.env.BOT_TOKEN;
const bot = new TelegramBot(token, { polling: true });

const AUTO_REPLY = `
您好，欢迎联系 Kanpwint Support 🤖
我们已收到您的消息，会尽快回复您。
`;

bot.on('message', (msg) => {
  bot.sendMessage(msg.chat.id, AUTO_REPLY);
});
