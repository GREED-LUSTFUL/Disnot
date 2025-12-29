const { Client, GatewayIntentBits } = require('discord.js');
const admin = require('firebase-admin');

// 1. Path to your JSON file (the one you download from Project Settings)
const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://disnot-97b05-default-rtdb.firebaseio.com"
});

const db = admin.database();

const client = new Client({ 
  intents: [
    GatewayIntentBits.Guilds, 
    GatewayIntentBits.GuildMessages, 
    GatewayIntentBits.MessageContent
  ] 
});

// This will tell you in the terminal if the bot actually started
client.on('ready', () => {
  console.log(`✅ Success! Logged in as ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
  // Ignore messages from the bot itself
  if (message.author.bot) return;

  if (message.content === '!activate') {
    try {
      await db.ref('app_trigger').set({
        status: 'active',
        timestamp: Date.now()
      });
      message.reply('🚀 Command sent to React Native app!');
      console.log("Database updated successfully.");
    } catch (error) {
      console.error("Firebase Error:", error);
      message.reply('❌ Failed to update database.');
    }
  }
});

// REMINDER: Use your NEW token here after resetting it in the portal
client.login(process.env.DISCORD_TOKEN);