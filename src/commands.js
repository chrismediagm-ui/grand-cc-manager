const {SlashCommandBuilder,PermissionFlagsBits,ChannelType}=require("discord.js");
const P=PermissionFlagsBits;
const commands=[
new SlashCommandBuilder().setName("ping").setDescription("Check bot status."),
new SlashCommandBuilder().setName("help").setDescription("Show bot commands."),
new SlashCommandBuilder().setName("ban").setDescription("Ban a member.").addUserOption(o=>o.setName("user").setDescription("Member").setRequired(true)).addStringOption(o=>o.setName("reason").setDescription("Reason")).setDefaultMemberPermissions(P.BanMembers),
new SlashCommandBuilder().setName("kick").setDescription("Kick a member.").addUserOption(o=>o.setName("user").setDescription("Member").setRequired(true)).addStringOption(o=>o.setName("reason").setDescription("Reason")).setDefaultMemberPermissions(P.KickMembers),
new SlashCommandBuilder().setName("timeout").setDescription("Timeout a member.").addUserOption(o=>o.setName("user").setDescription("Member").setRequired(true)).addIntegerOption(o=>o.setName("minutes").setDescription("Minutes").setRequired(true).setMinValue(1).setMaxValue(40320)).addStringOption(o=>o.setName("reason").setDescription("Reason")).setDefaultMemberPermissions(P.ModerateMembers),
new SlashCommandBuilder().setName("warn").setDescription("Warn a member.").addUserOption(o=>o.setName("user").setDescription("Member").setRequired(true)).addStringOption(o=>o.setName("reason").setDescription("Reason").setRequired(true)).setDefaultMemberPermissions(P.ModerateMembers),
new SlashCommandBuilder().setName("warnings").setDescription("View member warnings.").addUserOption(o=>o.setName("user").setDescription("Member").setRequired(true)).setDefaultMemberPermissions(P.ModerateMembers),
new SlashCommandBuilder().setName("purge").setDescription("Delete 1-100 recent messages.").addIntegerOption(o=>o.setName("amount").setDescription("Amount").setRequired(true).setMinValue(1).setMaxValue(100)).setDefaultMemberPermissions(P.ManageMessages),
new SlashCommandBuilder().setName("announce").setDescription("Send an announcement.").addChannelOption(o=>o.setName("channel").setDescription("Text channel").addChannelTypes(ChannelType.GuildText).setRequired(true)).addStringOption(o=>o.setName("message").setDescription("Announcement").setRequired(true)).setDefaultMemberPermissions(P.ManageGuild),
new SlashCommandBuilder().setName("ticket-panel").setDescription("Post a ticket panel.").setDefaultMemberPermissions(P.ManageChannels),
new SlashCommandBuilder().setName("ticket-close").setDescription("Close this ticket.").setDefaultMemberPermissions(P.ManageChannels),
new SlashCommandBuilder().setName("verify-panel").setDescription("Post a verification panel.").setDefaultMemberPermissions(P.ManageRoles),
new SlashCommandBuilder().setName("staff-add").setDescription("Add staff member.").addUserOption(o=>o.setName("user").setDescription("Staff member").setRequired(true)).setDefaultMemberPermissions(P.ManageGuild),
new SlashCommandBuilder().setName("staff-remove").setDescription("Remove staff member.").addUserOption(o=>o.setName("user").setDescription("Staff member").setRequired(true)).setDefaultMemberPermissions(P.ManageGuild),
new SlashCommandBuilder().setName("staff-list").setDescription("List saved staff.").setDefaultMemberPermissions(P.ManageGuild),
new SlashCommandBuilder().setName("set-log-channel").setDescription("Set log channel.").addChannelOption(o=>o.setName("channel").setDescription("Text channel").addChannelTypes(ChannelType.GuildText).setRequired(true)).setDefaultMemberPermissions(P.ManageGuild),
new SlashCommandBuilder().setName("ask").setDescription("Ask the optional AI assistant.").addStringOption(o=>o.setName("question").setDescription("Question").setRequired(true))
].map(x=>x.toJSON());
module.exports={commands};
