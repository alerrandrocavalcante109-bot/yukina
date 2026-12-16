"use strict";
const { SlashCommandBuilder, PermissionFlagsBits, ChannelType, ActionRowBuilder, StringSelectMenuBuilder, EmbedBuilder, MessageFlags } = require("discord.js");
const storage = require("../system-storage").forSystem("support-tickets");
const { getUserLanguage } = require("../systems/idioma");
const { getMessage } = require("../systems/idioma/locales/ticket");
const CATEGORY_NAME = "🎫・suporte・tickets";
const LOG_NAME = "📜・registro-tickets";
const COLOR = 0xA7D8F0;
async function ensureCategory(guild) {
  let category = guild.channels.cache.find(c => c.type === ChannelType.GuildCategory && c.name === CATEGORY_NAME);
  if (!category) category = await guild.channels.create({ name: CATEGORY_NAME, type: ChannelType.GuildCategory, reason: "Categoria do sistema Suporte & Tickets da Yukina" });
  return category;
}
async function ensureLogChannel(guild, category, staffRoleId) {
  let channel = guild.channels.cache.find(c => c.type === ChannelType.GuildText && c.name === LOG_NAME);
  if (channel) {
    if (channel.parentId !== category.id) await channel.setParent(category.id, { lockPermissions: false }).catch(() => {});
    await channel.permissionOverwrites.edit(guild.id, { ViewChannel: false }).catch(() => {});
    await channel.permissionOverwrites.edit(guild.client.user.id, { ViewChannel: true, SendMessages: true, ReadMessageHistory: true, AttachFiles: true, EmbedLinks: true, ManageChannels: true }).catch(() => {});
    if (staffRoleId && guild.roles.cache.has(staffRoleId)) await channel.permissionOverwrites.edit(staffRoleId, { ViewChannel: true, SendMessages: true, ReadMessageHistory: true, AttachFiles: true, EmbedLinks: true }).catch(() => {});
    return channel;
  }
  const overwrites = [
    { id: guild.id, deny: [PermissionFlagsBits.ViewChannel] },
    { id: guild.client.user.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.ReadMessageHistory, PermissionFlagsBits.AttachFiles, PermissionFlagsBits.EmbedLinks, PermissionFlagsBits.ManageChannels] }
  ];
  if (staffRoleId && guild.roles.cache.has(staffRoleId)) overwrites.push({ id: staffRoleId, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.ReadMessageHistory, PermissionFlagsBits.AttachFiles, PermissionFlagsBits.EmbedLinks] });
  return guild.channels.create({ name: LOG_NAME, type: ChannelType.GuildText, parent: category.id, permissionOverwrites: overwrites, topic: "Registro privado de encerramentos e transcrições dos tickets da Yukina.", reason: "Canal privado de registros do sistema de tickets" });
}
function panelPayload(language) {
  const t = key => getMessage(language,key);
  const embed = new EmbedBuilder().setColor(COLOR).setAuthor({ name: "Yukina · Support & Tickets" }).setTitle(t("panelTitle"))
    .setDescription([t("panelIntro"), "", "🎫 **"+t("support")+"** — "+t("supportDesc")+".", "🛡️ **"+t("report")+"** — "+t("reportDesc")+".", "🌸 **"+t("partners")+"** — "+t("partnersDesc")+".", "💬 **"+t("other")+"** — "+t("otherDesc")+".", "", t("security")].join("\n"))
    .setFooter({ text: t("footer") });
  const menu = new StringSelectMenuBuilder().setCustomId("yukina:ticket:open").setPlaceholder(t("placeholder")).addOptions(
    { label:t("support"),description:t("supportDesc"),value:"suporte",emoji:"🎫" },
    { label:t("report"),description:t("reportDesc"),value:"denuncia",emoji:"🛡️" },
    { label:t("partners"),description:t("partnersDesc"),value:"parcerias",emoji:"🌸" },
    { label:t("other"),description:t("otherDesc"),value:"outros",emoji:"💬" }
  );
  return { embeds:[embed],components:[new ActionRowBuilder().addComponents(menu)],allowedMentions:{parse:[]} };
}
module.exports = {
 data:new SlashCommandBuilder().setName("ticket").setDescription("Gerencia o sistema de Suporte & Tickets da Yukina.").setDMPermission(false)
  .addSubcommand(s=>s.setName("painel").setDescription("Cria a categoria e publica o painel neste canal."))
  .addSubcommand(s=>s.setName("cargo").setDescription("Define o cargo existente que atenderá os tickets.").addRoleOption(o=>o.setName("cargo").setDescription("Cargo de suporte já existente.").setRequired(true))),
 name:"ticket",aliases:["tickets","suporte"],
 async execute(interaction){
  const language=await getUserLanguage(interaction.user.id);
  if(!interaction.guild)return interaction.reply({content:getMessage(language,"server"),flags:MessageFlags.Ephemeral});
  if(!interaction.memberPermissions?.has(PermissionFlagsBits.ManageGuild))return interaction.reply({content:getMessage(language,"manage"),flags:MessageFlags.Ephemeral});
  const sub=interaction.options.getSubcommand(); await interaction.deferReply({flags:MessageFlags.Ephemeral});
  try{
   const config=await storage.get(interaction.guild.id,"config",{});
   if(sub==="cargo"){
    const role=interaction.options.getRole("cargo",true);
    if(role.managed||role.id===interaction.guild.id)return interaction.editReply(getMessage(language,"roleInvalid"));
    config.staffRoleId=role.id;await storage.set(interaction.guild.id,"config",config);
    return interaction.editReply(getMessage(language,"roleSaved",{role:role.id}));
   }
   const category=await ensureCategory(interaction.guild),logChannel=await ensureLogChannel(interaction.guild,category,config.staffRoleId);
   config.categoryId=category.id;config.logChannelId=logChannel.id;await storage.set(interaction.guild.id,"config",config);
   await interaction.channel.send(panelPayload(language));
   return interaction.editReply(getMessage(language,"panel",{category:category.id,log:logChannel.id})+(config.staffRoleId?"":"\n\n"+getMessage(language,"needRole")));
  }catch(error){console.error("[Tickets] Falha ao configurar painel:",error);return interaction.editReply(getMessage(language,"failure"));}
 },
 async prefixExecute(message,args=[]){
  const language=await getUserLanguage(message.author.id);
  if(!message.guild)return message.reply(getMessage(language,"server"));
  if(!message.member.permissions.has(PermissionFlagsBits.ManageGuild))return message.reply(getMessage(language,"manage"));
  const action=String(args[0]||"painel").toLowerCase(),config=await storage.get(message.guild.id,"config",{});
  if(action==="cargo"){
   const role=message.mentions.roles.first();if(!role)return message.reply(getMessage(language,"prefixRole"));
   config.staffRoleId=role.id;await storage.set(message.guild.id,"config",config);
   return message.reply(getMessage(language,"roleSaved",{role:role.id}));
  }
  if(action!=="painel")return message.reply(getMessage(language,"prefixUsage"));
  try{
   const category=await ensureCategory(message.guild),logChannel=await ensureLogChannel(message.guild,category,config.staffRoleId);
   config.categoryId=category.id;config.logChannelId=logChannel.id;await storage.set(message.guild.id,"config",config);
   await message.channel.send(panelPayload(language));return message.reply(getMessage(language,"prefixPanel"));
  }catch(error){console.error("[Tickets] Falha ao configurar painel:",error);return message.reply(getMessage(language,"failure"));}
 }
};
