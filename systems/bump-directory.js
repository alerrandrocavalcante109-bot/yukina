"use strict";
const fs = require("node:fs/promises");
const path = require("node:path");
const { MongoClient } = require("mongodb");
let connection;
async function database() {
  if (!process.env.MONGODB_URI) throw new Error("MongoDB indisponível");
  if (!connection) {
    const client = new MongoClient(process.env.MONGODB_URI.trim(), {appName:"Yukina-Diretorio",serverSelectionTimeoutMS:10000});
    connection = client.connect().then(()=>client.db((process.env.MONGODB_DB || "yukina").trim())).catch(e=>{connection=null;throw e});
  }
  return connection;
}
const mediaCache = new Map();
async function mediaFor(s, client) {
  const id = String(s._id);
  const cached = mediaCache.get(id);
  if (cached && Date.now() - cached.at < 300000) return cached.value;
  let guild = client?.guilds?.cache?.get(id);
  if (!guild && client?.guilds?.fetch) {
    try { guild = await client.guilds.fetch(id); } catch {}
  }
  let icon = guild?.iconURL({size:256}) || s.icon || null;
  let banner = guild?.bannerURL({size:4096}) || s.banner || null;
  if ((!icon || !banner) && client?.fetchInvite && s.invite) {
    try {
      const invite = await client.fetchInvite(s.invite);
      if (invite.guild?.id === id) {
        icon ||= invite.guild.iconURL?.({size:256}) || null;
        banner ||= invite.guild.bannerURL?.({size:1024}) || null;
      }
    } catch {}
  }
  let members = guild?.memberCount ?? s.members ?? null;
  let online = s.online ?? null;
  if (client?.fetchInvite && s.invite) {
    try {
      const invite = await client.fetchInvite(s.invite, {withCounts:true});
      if (invite.guild?.id === id) {
        members = invite.memberCount ?? members;
        online = invite.presenceCount ?? online;
      }
    } catch {}
  }
  const value = {icon, banner, members, online};
  if (icon || banner) mediaCache.set(id, {at:Date.now(), value});
  return value;
}
module.exports = async function directory(req,res,url,client) {
  const p=url.pathname;
  if (p!=="/divulgacao" && p!=="/divulgacao.html" && !p.startsWith("/api/bump/")) return false;
  const json=(status,data)=>{res.writeHead(status,{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"});res.end(JSON.stringify(data));return true};
  if(req.method!=="GET") return json(405,{ok:false});
  try {
    if(p==="/divulgacao" || p==="/divulgacao.html") {
      const html=await fs.readFile(path.join(__dirname,"..","divulgacao.html"));
      res.writeHead(200,{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-cache"});res.end(html);return true;
    }
    const db=await database(), servers=db.collection("bump_servers");
    if(p==="/api/bump/servers") {
      const docs=await servers.find({enabled:true},{projection:{name:1,invite:1,icon:1,banner:1,members:1,online:1,description:1,category:1,bumps:1,lastBumpAt:1,createdAt:1}}).sort({lastBumpAt:-1}).toArray();
      const cards = await Promise.all(docs.map(async s => ({id:String(s._id),...await mediaFor(s, client),name:s.name,description:String(s.description ?? '').replace(/[\r\n\u2028\u2029]+/g, ' ').replace(/ {2,}/g, ' ').trim(),category:s.category,bumps:Number(s.bumps)||0,lastBumpAt:new Date(s.lastBumpAt||0).getTime(),createdAt:new Date(s.createdAt||0).getTime()})));
      return json(200,{ok:true,servers:cards});
    }
    const detail=p.match(/^\/api\/bump\/server\/(\d{15,22})$/);
    if(detail) {
      const s=await servers.findOne({_id:detail[1],enabled:true});
      if(!s) return json(404,{ok:false});
      let guild=client?.guilds?.cache?.get(detail[1]);
      if(!guild && client?.guilds?.fetch) {try {guild=await client.guilds.fetch(detail[1]);} catch {}}
      let roles=null,owner=null;
      if(guild){
        try {await guild.roles.fetch(); roles=guild.roles.cache.filter(r=>r.id!==guild.id).size;} catch {}
        try {const member=await guild.fetchOwner(); owner={id:member.id,name:member.user?.globalName||member.user?.username||member.id};} catch {if(guild.ownerId) owner={id:guild.ownerId,name:guild.ownerId};}
      }
      return json(200,{ok:true,server:{id:String(s._id),...await mediaFor(s,client),name:s.name,description:s.description,category:s.category,createdAt:guild?.createdTimestamp??null,roles,owner}});
    }
    const match=p.match(/^\/api\/bump\/join\/(\d{15,22})$/);
    if(match) {
      const s=await servers.findOne({_id:match[1],enabled:true});
      if(!s || !/^https:\/\/discord\.gg\/[a-zA-Z0-9-]+$/.test(s.invite||"")) return json(404,{ok:false});
      await servers.updateOne({_id:s._id},{$inc:{directoryClicks:1}});
      res.writeHead(302,{Location:s.invite,"Cache-Control":"no-store"});res.end();return true;
    }
    return json(404,{ok:false});
  } catch(e) {console.error("[Diretório Bump]",e.message);return json(503,{ok:false,detail:"Diretório indisponível"});}
};
