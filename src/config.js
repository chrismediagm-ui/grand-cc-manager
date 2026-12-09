require("dotenv").config();
for (const key of ["DISCORD_TOKEN","CLIENT_ID","GUILD_ID"]) {
  if (!process.env[key]) { console.error(`Missing ${key}; configure your .env file.`); process.exit(1); }
}
module.exports = {
  token: process.env.DISCORD_TOKEN, clientId: process.env.CLIENT_ID, guildId: process.env.GUILD_ID,
  aiApiKey: process.env.AI_API_KEY || "", aiModel: process.env.AI_MODEL || "gpt-4o-mini",
  aiBaseURL: process.env.AI_BASE_URL || "", supportRoleId: process.env.TICKET_SUPPORT_ROLE_ID || "",
  verifiedRoleId: process.env.VERIFIED_ROLE_ID || ""
};
