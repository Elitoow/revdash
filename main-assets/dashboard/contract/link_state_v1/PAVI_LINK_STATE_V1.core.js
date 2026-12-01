(function(root,factory){
  const api=factory();
  if(typeof module==='object' && module.exports) module.exports=api;
  root.PaviLinkStateV1=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';

  const STATES=Object.freeze({
    CONNECTING:'CONNECTING',
    ONLINE:'ONLINE',
    STALE:'STALE',
    OFFLINE:'OFFLINE',
    RECOVERING:'RECOVERING'
  });

  const DEFAULTS=Object.freeze({
    staleAfterMs:550,
    holdLastGoodMs:1100,
    offlineAfterMs:3200,
    startupGoodFrames:2,
    recoveryGoodFrames:3
  });

  function cfg(input){
    return Object.assign({},DEFAULTS,input||{});
  }

  function create(options,now){
    const c=cfg(options);
    const t=Number.isFinite(now)?now:Date.now();
    return {
      config:c,
      status:STATES.CONNECTING,
      enteredAt:t,
      startedAt:t,
      lastGoodAt:-1,
      lastHttpOkAt:-1,
      lastContractOkAt:-1,
      startupGood:0,
      recoveryGood:0,
      transitions:0,
      recoveries:0,
      discontinuities:0,
      lastReason:'STARTUP'
    };
  }

  function transition(sm,next,now,reason){
    if(sm.status===next) return false;
    sm.status=next;
    sm.enteredAt=now;
    sm.transitions++;
    if(reason) sm.lastReason=reason;
    return true;
  }

  function ageMs(sm,now){
    return sm.lastGoodAt<0 ? Infinity : Math.max(0,now-sm.lastGoodAt);
  }

  function holdUntilMs(sm){
    return sm.config.staleAfterMs+sm.config.holdLastGoodMs;
  }

  function offlineAtMs(sm){
    return sm.config.staleAfterMs+sm.config.offlineAfterMs;
  }

  function snapshot(sm,now){
    const t=Number.isFinite(now)?now:Date.now();
    const age=ageMs(sm,t);
    return {
      status:sm.status,
      ageMs:Number.isFinite(age)?age:null,
      hasGood:sm.lastGoodAt>=0,
      holdLastGood:sm.lastGoodAt>=0 && age<=holdUntilMs(sm),
      displayExpired:sm.lastGoodAt<0 || age>holdUntilMs(sm),
      staleAfterMs:sm.config.staleAfterMs,
      holdLastGoodMs:sm.config.holdLastGoodMs,
      offlineAfterMs:sm.config.offlineAfterMs,
      offlineAtMs:offlineAtMs(sm),
      startupGood:sm.startupGood,
      recoveryGood:sm.recoveryGood,
      transitions:sm.transitions,
      recoveries:sm.recoveries,
      discontinuities:sm.discontinuities,
      lastReason:sm.lastReason
    };
  }

  function tick(sm,now){
    const t=Number.isFinite(now)?now:Date.now();

    if(sm.lastGoodAt<0){
      if(sm.status===STATES.CONNECTING && (t-sm.startedAt)>offlineAtMs(sm)){
        transition(sm,STATES.OFFLINE,t,'STARTUP_TIMEOUT');
      }
      return snapshot(sm,t);
    }

    const age=ageMs(sm,t);

    if((sm.status===STATES.ONLINE || sm.status===STATES.RECOVERING) &&
       age>sm.config.staleAfterMs){
      sm.recoveryGood=0;
      transition(sm,STATES.STALE,t,'FRAME_STALE');
    }

    if(sm.status===STATES.STALE && age>offlineAtMs(sm)){
      transition(sm,STATES.OFFLINE,t,'FRAME_OFFLINE');
    }

    return snapshot(sm,t);
  }

  function observe(sm,event,now){
    const t=Number.isFinite(now)?now:Date.now();
    const e=event||{};

    if(e.httpOk) sm.lastHttpOkAt=t;
    if(e.contractOk) sm.lastContractOkAt=t;

    if(e.contractOk && e.wireOnline){
      sm.lastGoodAt=t;
      sm.lastReason='GOOD_FRAME';

      if(sm.status===STATES.CONNECTING){
        sm.startupGood++;
        if(sm.startupGood>=sm.config.startupGoodFrames){
          transition(sm,STATES.ONLINE,t,'STARTUP_STABLE');
        }
      }else if(sm.status===STATES.ONLINE){
        sm.recoveryGood=0;
      }else if(sm.status===STATES.STALE || sm.status===STATES.OFFLINE){
        sm.recoveryGood=1;
        transition(sm,STATES.RECOVERING,t,'RECOVERY_STARTED');
      }else if(sm.status===STATES.RECOVERING){
        sm.recoveryGood++;
        if(sm.recoveryGood>=sm.config.recoveryGoodFrames){
          sm.recoveryGood=0;
          sm.recoveries++;
          transition(sm,STATES.ONLINE,t,'RECOVERY_STABLE');
        }
      }

      return tick(sm,t);
    }

    if(e.contractOk && !e.wireOnline){
      sm.startupGood=0;
      sm.recoveryGood=0;
      sm.lastReason=e.reason||'WIRE_OFFLINE';

      if(sm.lastGoodAt<0){
        transition(sm,STATES.OFFLINE,t,sm.lastReason);
      }else if(sm.status!==STATES.OFFLINE){
        transition(sm,STATES.STALE,t,sm.lastReason);
      }

      return tick(sm,t);
    }

    // HTTP failure or contract rejection does not instantly erase a good link.
    // Age-based tick decides STALE/OFFLINE; during RECOVERING one bad frame
    // breaks the recovery streak.
    if(sm.status===STATES.RECOVERING){
      sm.recoveryGood=0;
      transition(sm,STATES.STALE,t,e.reason||'RECOVERY_INTERRUPTED');
    }else if(e.reason){
      sm.lastReason=e.reason;
    }

    return tick(sm,t);
  }

  function discontinuity(sm,now,reason){
    const t=Number.isFinite(now)?now:Date.now();
    sm.discontinuities++;
    sm.startupGood=0;
    sm.recoveryGood=0;
    // Preserve lastGoodAt so hold/stale behavior remains bounded.
    if(sm.lastGoodAt>=0){
      transition(sm,STATES.RECOVERING,t,reason||'DISCONTINUITY');
    }else{
      transition(sm,STATES.CONNECTING,t,reason||'DISCONTINUITY');
    }
    return snapshot(sm,t);
  }

  function reset(sm,now){
    const fresh=create(sm && sm.config ? sm.config : DEFAULTS,
                       Number.isFinite(now)?now:Date.now());
    Object.keys(sm).forEach(k=>delete sm[k]);
    Object.assign(sm,fresh);
    return snapshot(sm,Number.isFinite(now)?now:Date.now());
  }

  return {STATES,DEFAULTS,create,observe,tick,snapshot,discontinuity,reset};
});
