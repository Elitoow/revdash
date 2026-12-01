const L=require('../link_state_v1/PAVI_LINK_STATE_V1.core.js');
function A(v,msg){if(!v)throw new Error(msg)}
function E(a,b,msg){if(a!==b)throw new Error(msg+': '+a+' !== '+b)}

let sm=L.create({},0);
L.observe(sm,{httpOk:true,contractOk:true,wireOnline:true},100);
let s=L.observe(sm,{httpOk:true,contractOk:true,wireOnline:true},300);
E(s.status,'ONLINE','startup');

s=L.discontinuity(sm,350,'BRIDGE_REBOOT');
E(s.status,'RECOVERING','bridge reboot enters recovering');
E(s.discontinuities,1,'disc count');

s=L.observe(sm,{httpOk:true,contractOk:true,wireOnline:true},500);
E(s.status,'RECOVERING','recovery 1');
s=L.observe(sm,{httpOk:true,contractOk:true,wireOnline:true},700);
E(s.status,'RECOVERING','recovery 2');
s=L.observe(sm,{httpOk:true,contractOk:true,wireOnline:true},900);
E(s.status,'ONLINE','recovery 3 online');
E(s.recoveries,1,'recovery count');

s=L.observe(sm,{httpOk:false,contractOk:false,wireOnline:false,reason:'HTTP_TIMEOUT'},1050);
E(s.status,'ONLINE','one timeout not instant offline');
s=L.tick(sm,1500);
E(s.status,'STALE','age stale after timeout');
s=L.tick(sm,4700);
E(s.status,'OFFLINE','age offline');

s=L.observe(sm,{httpOk:true,contractOk:true,wireOnline:true},4900);
E(s.status,'RECOVERING','offline to recovering');
L.observe(sm,{httpOk:true,contractOk:true,wireOnline:true},5100);
s=L.observe(sm,{httpOk:true,contractOk:true,wireOnline:true},5300);
E(s.status,'ONLINE','recover after offline');
E(s.recoveries,2,'recoveries total');

console.log('PAVI_AUTO_RECONNECT_V1_CORE_SELFTEST_PASS');
