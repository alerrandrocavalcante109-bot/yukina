const { MessageFlags } = require("discord.js");
const { SlashCommandBuilder, PermissionFlagsBits, ChannelType } = require("discord.js");
const { db, DEFAULT_MESSAGE } = require("../systems/reward-events");
module.exports = {
  data: new SlashCommandBuilder().setName("config").setDescription("Configura recompensas da Yukina.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild).setDMPermission(false)
    .addSubcommand(s=>s.setName("bump").setDescription("Configura o bump do DISBOARD.")
      .addChannelOption(o=>o.setName("canal").setDescription("Canal de bump e lembrete.").addChannelTypes(ChannelType.GuildText,ChannelType.GuildAnnouncement))
      .addRoleOption(o=>o.setName("cargo").setDescription("Cargo para lembretes."))
      .addBooleanOption(o=>o.setName("mencionar").setDescription("Mencionar o cargo?"))
      .addStringOption(o=>o.setName("mensagem").setDescription("Mensagem com {servidor}, {canal}, {cargo}, {comando}.").setMaxLength(1800))
      .addBooleanOption(o=>o.setName("ativo").setDescription("Ativar ou desativar."))
      .addIntegerOption(o=>o.setName("recompensa").setDescription("KZ por bump (padrão 50000).").setMinValue(1).setMaxValue(1000000000)))
    .addSubcommand(s=>s.setName("loritta").setDescription("Configura reputações da Loritta.")
      .addChannelOption(o=>o.setName("canal").setDescription("Canal das confirmações.").addChannelTypes(ChannelType.GuildText,ChannelType.GuildAnnouncement))
      .addIntegerOption(o=>o.setName("recompensa").setDescription("KZ por reputação recebida.").setMinValue(1).setMaxValue(1000000000))
      .addBooleanOption(o=>o.setName("ativo").setDescription("Ativar ou desativar."))),
  async execute(i) {
    if(!i.inGuild() || !i.memberPermissions?.has(PermissionFlagsBits.ManageGuild)) return i.reply({content:"Sem permissão.",flags: MessageFlags.Ephemeral});
    await i.deferReply({flags: MessageFlags.Ephemeral});
    try {
      const kind=i.options.getSubcommand(), col=(await db()).collection(kind+"_configs"), guildId=i.guildId;
      const set={}; const channel=i.options.getChannel("canal"), role=kind==="bump"?i.options.getRole("cargo"):null;
      if(channel) set.channelId=channel.id;
      if(role) set.roleId=role.id;
      const amount=i.options.getInteger("recompensa"), active=i.options.getBoolean("ativo");
      if(amount!==null) set.amount=amount;
      if(active!==null) set.enabled=active;
      if(kind==="bump") {
        const mention=i.options.getBoolean("mencionar"), msg=i.options.getString("mensagem");
        if(mention!==null) set.mentionRole=mention;
        if(msg!==null) set.message=msg;
      }
      const defaults=kind==="bump"?{enabled:false,amount:50000,mentionRole:false,message:DEFAULT_MESSAGE}:{enabled:false,amount:10000};
      if(Object.keys(set).length) {
        const old=await col.findOne({guildId});
        const merged={...defaults,...old,...set};
        if(merged.enabled && (!merged.channelId || !merged.amount)) return i.editReply("Configure o canal e a recompensa antes de ativar.");
        await col.updateOne({guildId},{$set:{...set,updatedAt:new Date()},$setOnInsert:{guildId,...Object.fromEntries(Object.entries(defaults).filter(([k])=>!(k in set))) }},{upsert:true});
      }
      const c=await col.findOne({guildId})||defaults;
      const lines=["**"+(kind==="bump"?"DISBOARD":"Loritta")+"**","Ativo: "+(c.enabled?"Sim":"Não"),"Canal: "+(c.channelId?"<#"+c.channelId+">":"Não configurado"),"Recompensa: "+c.amount.toLocaleString("pt-BR")+" KZ"];
      if(kind==="bump") lines.push("Cargo: "+(c.roleId?"<@&"+c.roleId+">":"Não configurado"),"Mencionar: "+(c.mentionRole?"Sim":"Não"),"Mensagem: "+c.message);
      return i.editReply({content:lines.join("\n"),allowedMentions:{parse:[]}});
    } catch(e) { console.error("[Config recompensas]",e); return i.editReply("Não foi possível salvar ou consultar as configurações."); }
  }
};