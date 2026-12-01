const L=require('./PAVI_LINK_STATE_V1.core.js');
function fail(msg){throw new Error(msg)}
function assertEq(a,b,msg){if(a!==b)fail(msg+': '+a+' !== '+b)}
function runTimeline(tl){
  let sm=L.create({},0), snap=L.snapshot(sm,0);
  for(const e of tl){
    if(e.op==='create'){sm=L.create({},e.at);snap=L.snapshot(sm,e.at)}
    else if(e.op==='good') snap=L.observe(sm,{httpOk:true,contractOk:true,wireOnline:true},e.at);
    else if(e.op==='wireOffline') snap=L.observe(sm,{httpOk:true,contractOk:true,wireOnline:false,reason:'WIRE_OFFLINE'},e.at);
    else if(e.op==='contractReject') snap=L.observe(sm,{httpOk:true,contractOk:false,wireOnline:false,reason:'CONTRACT_REJECT'},e.at);
    else if(e.op==='httpFail') snap=L.observe(sm,{httpOk:false,contractOk:false,wireOnline:false,reason:'HTTP_FAIL'},e.at);
    else if(e.op==='tick') snap=L.tick(sm,e.at);
    else fail('unknown op '+e.op);
    assertEq(snap.status,e.expect,'state at '+e.at+' '+e.op);
    if(Object.prototype.hasOwnProperty.call(e,'hold')) assertEq(snap.holdLastGood,e.hold,'hold at '+e.at);
  }
  return snap;
}
const fs=require('fs');
for(const fn of ['fixtures/PASS_main_timeline.json','fixtures/PASS_bridge_reachable_ecu_offline.json']){
  runTimeline(JSON.parse(fs.readFileSync(fn,'utf8')));
}
const sm=L.create({},0);
L.observe(sm,{httpOk:true,contractOk:true,wireOnline:true},100);
L.observe(sm,{httpOk:true,contractOk:true,wireOnline:true},300);
let s=L.observe(sm,{httpOk:false,contractOk:false,wireOnline:false,reason:'HTTP_FAIL'},500);
assertEq(s.status,'ONLINE','single HTTP failure');
s=L.tick(sm,900);
assertEq(s.status,'STALE','HTTP loss eventually stale');
console.log('PAVI_LINK_STATE_V1_SELFTEST_PASS');
