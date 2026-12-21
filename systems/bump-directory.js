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
      const docs=await servers.find({enabled:true},{projection:{name:1,description:1,category:1,bumps:1,lastBumpAt:1,createdAt:1}}).sort({lastBumpAt:-1}).toArray();
      return json(200,{ok:true,servers:docs.map(s=>({id:String(s._id),icon:client?.guilds?.cache?.get(String(s._id))?.iconURL({size:256}) || null,banner:client?.guilds?.cache?.get(String(s._id))?.bannerURL({size:1024}) || null,name:s.name,description:String(s.description ?? '').replace(/[\r\n\u2028\u2029]+/g, ' ').replace(/ {2,}/g, ' ').trim(),category:s.category,bumps:Number(s.bumps)||0,lastBumpAt:new Date(s.lastBumpAt||0).getTime(),createdAt:new Date(s.createdAt||0).getTime()}))});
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
