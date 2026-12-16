"use strict";
const { ChannelType, PermissionFlagsBits, ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder, MessageFlags } = require("discord.js");
const storage = require("../../system-storage").forSystem("support-tickets");
const { getUserLanguage } = require("../../systems/idioma");
const { getMessage } = require("../../systems/idioma/locales/ticket");
const TYPES = {
 suporte:{labelKey:"support",descKey:"supportDesc",emoji:"🎫",slug:"suporte"},
 denuncia:{labelKey:"report",descKey:"reportDesc",emoji:"🛡️",slug:"denuncia"},
 parcerias:{labelKey:"partners",descKey:"partnersDesc",emoji:"🌸",slug:"parcerias"},
 outros:{labelKey:"other",descKey:"otherDesc",emoji:"💬",slug:"outros"}
};
const locks=new Set();
module.exports={
 customId:"yukina:ticket:open",
 async execute(interaction){
  if(!interaction.guild||!interaction.isStringSelectMenu())return;
  const guild=interaction.guild,user=interaction.user,language=await getUserLanguage(user.id),t=(key,vars)=>getMessage(language,key,vars);
  const type=TYPES[interaction.values[0]];
  if(!type)return interaction.reply({content:t("badType"),flags:MessageFlags.Ephemeral});
  const lockKey=guild.id+":"+user.id;
  if(locks.has(lockKey))return interaction.reply({content:t("busy"),flags:MessageFlags.Ephemeral});
  locks.add(lockKey);await interaction.deferReply({flags:MessageFlags.Ephemeral});
  try{
   const config=await storage.get(guild.id,"config",{});
   if(!config.categoryId)return interaction.editReply(t("notConfigured"));
   const records=await storage.list(guild.id,{limit:2000});
   const existing=records.find(row=>row.key.startsWith("ticket:")&&row.value?.userId===user.id&&row.value?.status==="open");
   if(existing){
    const channel=guild.channels.cache.get(existing.value.channelId);
    if(channel)return interaction.editReply(t("alreadyOpen",{channel:channel.id}));
    await storage.set(guild.id,existing.key,{...existing.value,status:"orphaned",closedAt:Date.now()});
   }
   const category=guild.channels.cache.get(config.categoryId)||await guild.channels.fetch(config.categoryId).catch(()=>null);
   if(!category||category.type!==ChannelType.GuildCategory)return interaction.editReply(t("categoryMissing"));
   const sequence=Number(await storage.get(guild.id,"sequence",0))+1;
   await storage.set(guild.id,"sequence",sequence);
   const channelName="ticket-"+String(sequence).padStart(4,"0")+"-"+type.slug;
   const overwrites=[
    {id:guild.id,deny:[PermissionFlagsBits.ViewChannel]},
    {id:user.id,allow:[PermissionFlagsBits.ViewChannel,PermissionFlagsBits.SendMessages,PermissionFlagsBits.ReadMessageHistory,PermissionFlagsBits.AttachFiles,PermissionFlagsBits.EmbedLinks]},
    {id:interaction.client.user.id,allow:[PermissionFlagsBits.ViewChannel,PermissionFlagsBits.SendMessages,PermissionFlagsBits.ReadMessageHistory,PermissionFlagsBits.ManageChannels,PermissionFlagsBits.AttachFiles,PermissionFlagsBits.EmbedLinks]}
   ];
   const role=config.staffRoleId&&guild.roles.cache.get(config.staffRoleId);
   if(role)overwrites.push({id:role.id,allow:[PermissionFlagsBits.ViewChannel,PermissionFlagsBits.SendMessages,PermissionFlagsBits.ReadMessageHistory,PermissionFlagsBits.AttachFiles,PermissionFlagsBits.EmbedLinks]});
   const channel=await guild.channels.create({name:channelName,type:ChannelType.GuildText,parent:category.id,permissionOverwrites:overwrites,topic:"Yukina ticket #"+sequence+" | owner:"+user.id+" | type:"+type.slug+" | status:open",reason:"Ticket privado aberto por "+user.id+" ("+type.slug+")"});
   const record={ticketId:sequence,guildId:guild.id,channelId:channel.id,userId:user.id,username:user.username,type:type.slug,typeLabel:t(type.labelKey),status:"open",createdAt:Date.now(),claimedBy:null};
   await storage.set(guild.id,"ticket:"+sequence,record);
   const embed=new EmbedBuilder().setColor(0xA7D8F0).setTitle(type.emoji+" "+t("ticketTitle",{id:sequence}))
    .setDescription([t("ticketIntro",{user:user.id}),t(type.descKey),"",t("guidance"),t("guidance1"),t("guidance2"),t("guidance3"),"",t("waiting")].join("\n"))
    .addFields({name:t("requester"),value:"<@"+user.id+">",inline:true},{name:t("category"),value:t(type.labelKey),inline:true},{name:t("assignee"),value:t("waitingStaff"),inline:true})
    .setFooter({text:"Yukina · #"+sequence}).setTimestamp();
   const buttons=new ActionRowBuilder().addComponents(
    new ButtonBuilder().setCustomId("yukina:ticket:claim:"+sequence).setLabel(t("claim")).setEmoji("🙋").setStyle(ButtonStyle.Primary),
    new ButtonBuilder().setCustomId("yukina:ticket:close:"+sequence).setLabel(t("close")).setEmoji("🔒").setStyle(ButtonStyle.Danger)
   );
   await channel.send({content:(role?"<@&"+role.id+"> ":"")+"<@"+user.id+">",embeds:[embed],components:[buttons],allowedMentions:{users:[user.id],roles:role?[role.id]:[]}});
   return interaction.editReply(t("created",{channel:channel.id}));
  }catch(error){console.error("[Tickets] Falha ao abrir ticket:",error);return interaction.editReply(t("openFailure"));}
  finally{locks.delete(lockKey);}
 }
};
