const test = require("node:test");
const assert = require("node:assert/strict");
const { parseRep, bumpUser, isBump, render, COOLDOWN, DISBOARD, LORITTA } = require("../systems/reward-events");
test("Loritta identifica quem recebeu, não quem deu",()=>{
  assert.deepEqual(parseRep("<:lori_heart:853052040425766923> | <@111> deu uma reputação para <@222>, agora ele possui 2,349 reputações!"),{giverId:"111",userId:"222"});
  assert.equal(parseRep("<@111> deu uma reputação para <@111>"),null);
  assert.equal(parseRep("mensagem comum"),null);
});
test("Bump exige confirmação e identifica o autor",()=>{
  assert.equal(isBump("Bump done!"),true);
  assert.equal(isBump("Please wait 2 hours before bump"),false);
  assert.equal(bumpUser({interactionMetadata:{user:{id:"123"}}}),"123");
  assert.equal(bumpUser({}),null);
});
test("Lembrete substitui variáveis",()=>{
  assert.equal(render("{servidor} {canal} {cargo} {comando}",{name:"Teste"},{channelId:"123",roleId:"456"}),"Teste <#123> <@&456> /bump");
  assert.equal(COOLDOWN,7200000);
  assert.notEqual(DISBOARD,LORITTA);
});
