require("dotenv").config();
const axios = require('axios');
const { Telegraf } = require('telegraf');

const bot = new Telegraf(process.env.BOT_TOKEN);

bot.start((ctx) => {
    ctx.reply(`Salom ${ctx.from.first_name}, menga savol yuboring`);
});

bot.on('text', async (ctx) => {
    const userMessage = ctx.message.text;
    await ctx.reply('⏳ Javob bormoqda...');

    try {
        const response = await axios.post(
            'https://api.groq.com/openai/v1/chat/completions',
            {
                model: "llama3-70b-8192",  
                messages: [{ role: "user", content: userMessage }]
            },
            {
                headers: {
                    'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        const reply = response.data.choices[0].message.content;
        await ctx.reply(reply);
    } catch (error) {
        console.error(error.response?.data || error.message);
        await ctx.reply("⚠️ Javob olishda xatolik yuz berdi.");
    }
});

bot.launch();
console.log("Bot ishga tushdi ✅");
