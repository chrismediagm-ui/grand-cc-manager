const {REST,Routes}=require("discord.js");
const config=require("./config");
const {commands}=require("./commands");
const rest=new REST({version:"10"}).setToken(config.token);
(async()=>{try{console.log("Registering guild commands...");await rest.put(Routes.applicationGuildCommands(config.clientId,config.guildId),{body:commands});console.log("Commands registered.");}catch(e){console.error(e);process.exitCode=1;}})();
