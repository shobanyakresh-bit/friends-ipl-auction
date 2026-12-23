const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const crypto = require("crypto");
const path = require("path");
const app = express(); const server = http.createServer(app); const io = new Server(server);
const PORT = process.env.PORT || 3000; app.use(express.static(path.join(__dirname,"public")));
const TEAMS = [["CSK","Chennai Super Kings"],["MI","Mumbai Indians"],["RCB","Royal Challengers Bengaluru"],["KKR","Kolkata Knight Riders"],["SRH","Sunrisers Hyderabad"],["RR","Rajasthan Royals"],["DC","Delhi Capitals"],["PBKS","Punjab Kings"],["GT","Gujarat Titans"],["LSG","Lucknow Super Giants"]];
const PLAYERS = [
["Rohit Sharma","Batter","India",2],["Virat Kohli","Batter","India",2],["Jasprit Bumrah","Fast bowler","India",2],
["Suryakumar Yadav","Batter","India",2],["Ravindra Jadeja","All-rounder","India",2],["Rishabh Pant","Wicketkeeper","India",2],
["Shubman Gill","Batter","India",2],["Hardik Pandya","All-rounder","India",2],["Mohammed Shami","Fast bowler","India",2],
["KL Rahul","Wicketkeeper","India",2],["Yuzvendra Chahal","Spinner","India",2],["Rashid Khan","Spinner","Afghanistan",2],
["Jos Buttler","Wicketkeeper","England",2],["David Warner","Batter","Australia",2],["Trent Boult","Fast bowler","New Zealand",2],
["Pat Cummins","Fast bowler","Australia",2],["Sunil Narine","All-rounder","West Indies",2],["Andre Russell","All-rounder","West Indies",2],
["Glenn Maxwell","All-rounder","Australia",2],["Faf du Plessis","Batter","South Africa",2],["Kagiso Rabada","Fast bowler","South Africa",2],
["Quinton de Kock","Wicketkeeper","South Africa",2],["Mitchell Starc","Fast bowler","Australia",2],["Heinrich Klaasen","Wicketkeeper","South Africa",2],
["Sanju Samson","Wicketkeeper","India",2],["Yashasvi Jaiswal","Batter","India",2],["Ruturaj Gaikwad","Batter","India",2],
["Shreyas Iyer","Batter","India",2],["Axar Patel","All-rounder","India",2],["Kuldeep Yadav","Spinner","India",2],
["Arshdeep Singh","Fast bowler","India",2],["Mohammed Siraj","Fast bowler","India",2],["Ishan Kishan","Wicketkeeper","India",2],
["Tilak Varma","Batter","India",1],["Rinku Singh","Batter","India",1],["Shivam Dube","All-rounder","India",1],
["Washington Sundar","All-rounder","India",1],["Ravi Bishnoi","Spinner","India",1],["Varun Chakravarthy","Spinner","India",1],
["Avesh Khan","Fast bowler","India",1],["T Natarajan","Fast bowler","India",1],["Deepak Chahar","Fast bowler","India",1],
["Prasidh Krishna","Fast bowler","India",1],["Mukesh Kumar","Fast bowler","India",0.5],["Harshal Patel","Fast bowler","India",1],
["Bhuvneshwar Kumar","Fast bowler","India",1],["Devdutt Padikkal","Batter","India",1],["Sai Sudharsan","Batter","India",1],
["Abhishek Sharma","All-rounder","India",1],["Nitish Kumar Reddy","All-rounder","India",0.5],["Jitesh Sharma","Wicketkeeper","India",0.5],
["Phil Salt","Wicketkeeper","England",1.5],["Liam Livingstone","All-rounder","England",1.5],["Sam Curran","All-rounder","England",1.5],
["Ben Stokes","All-rounder","England",1.5],["Jofra Archer","Fast bowler","England",1.5],["Harry Brook","Batter","England",1],
["Jonny Bairstow","Wicketkeeper","England",1],["Will Jacks","All-rounder","England",1],["Moeen Ali","All-rounder","England",1],
["Mark Wood","Fast bowler","England",1],["Adil Rashid","Spinner","England",0.75],["Reece Topley","Fast bowler","England",0.75],
["Cameron Green","All-rounder","Australia",1.5],["Travis Head","Batter","Australia",1.5],["Mitchell Marsh","All-rounder","Australia",1.5],
["Marcus Stoinis","All-rounder","Australia",1],["Tim David","Batter","Australia",1],["Matthew Wade","Wicketkeeper","Australia",0.75],
["Josh Hazlewood","Fast bowler","Australia",1.5],["Adam Zampa","Spinner","Australia",1],["Nathan Ellis","Fast bowler","Australia",0.75],
["Steve Smith","Batter","Australia",1],["Alex Carey","Wicketkeeper","Australia",0.75],["Jake Fraser-McGurk","Batter","Australia",1],
["Mitchell Santner","All-rounder","New Zealand",1],["Devon Conway","Wicketkeeper","New Zealand",1],["Kane Williamson","Batter","New Zealand",1],
["Rachin Ravindra","All-rounder","New Zealand",1],["Lockie Ferguson","Fast bowler","New Zealand",1],["Daryl Mitchell","All-rounder","New Zealand",1],
["Glenn Phillips","All-rounder","New Zealand",1],["Matt Henry","Fast bowler","New Zealand",0.75],["Ish Sodhi","Spinner","New Zealand",0.5],
["Nicholas Pooran","Wicketkeeper","West Indies",1.5],["Shimron Hetmyer","Batter","West Indies",1],["Rovman Powell","Batter","West Indies",1],
["Jason Holder","All-rounder","West Indies",1],["Romario Shepherd","All-rounder","West Indies",0.75],["Alzarri Joseph","Fast bowler","West Indies",1],
["Akeal Hosein","Spinner","West Indies",0.5],["Shai Hope","Wicketkeeper","West Indies",0.75],["Kyle Mayers","All-rounder","West Indies",0.75],
["Rahmanullah Gurbaz","Wicketkeeper","Afghanistan",1],["Mohammad Nabi","All-rounder","Afghanistan",0.75],["Mujeeb Ur Rahman","Spinner","Afghanistan",0.75],
["Fazalhaq Farooqi","Fast bowler","Afghanistan",0.75],["Azmatullah Omarzai","All-rounder","Afghanistan",0.75],
["Wanindu Hasaranga","All-rounder","Sri Lanka",1],["Maheesh Theekshana","Spinner","Sri Lanka",0.75],["Matheesha Pathirana","Fast bowler","Sri Lanka",1],
["Kusal Mendis","Wicketkeeper","Sri Lanka",0.75],["Pathum Nissanka","Batter","Sri Lanka",0.75],["Dilshan Madushanka","Fast bowler","Sri Lanka",0.5],
["Anrich Nortje","Fast bowler","South Africa",1],["Aiden Markram","All-rounder","South Africa",1],["David Miller","Batter","South Africa",1],
["Marco Jansen","All-rounder","South Africa",1],["Gerald Coetzee","Fast bowler","South Africa",0.75],["Tabraiz Shamsi","Spinner","South Africa",0.5],
["Rassie van der Dussen","Batter","South Africa",0.75],["Lungi Ngidi","Fast bowler","South Africa",0.75],["Reeza Hendricks","Batter","South Africa",0.5],
["Mustafizur Rahman","Fast bowler","Bangladesh",0.75],["Shakib Al Hasan","All-rounder","Bangladesh",1],["Litton Das","Wicketkeeper","Bangladesh",0.5],
["Taskin Ahmed","Fast bowler","Bangladesh",0.5],["Mehidy Hasan","All-rounder","Bangladesh",0.5],
["Babar Azam","Batter","Pakistan",2],["Mohammad Rizwan","Wicketkeeper","Pakistan",2],["Shaheen Shah Afridi","Fast bowler","Pakistan",2],
["MS Dhoni","Wicketkeeper","India",2],
["Yuvraj Singh","All-rounder","India",1.5],
["Shoaib Akhtar","Fast bowler","Pakistan",1.5],
["Chris Gayle","Batter","West Indies",2],
["Kieron Pollard","All-rounder","West Indies",1.5],
["Lasith Malinga","Fast bowler","Sri Lanka",1.5],
["AB de Villiers","Wicketkeeper","South Africa",2],
["Shane Watson","All-rounder","Australia",1.5],
["Suresh Raina","Batter","India",1.5],
["Dwayne Bravo","All-rounder","West Indies",1.5],
["Shane Warne","Spinner","Australia",1],
["Brett Lee","Fast bowler","Australia",1.5],
["Dale Steyn","Fast bowler","South Africa",1.5],
["Virender Sehwag","Batter","India",1.5],
["Gautam Gambhir","Batter","India",1],
["Yusuf Pathan","All-rounder","India",1],
["Irfan Pathan","All-rounder","India",1],
["Harbhajan Singh","Spinner","India",1],
["Anil Kumble","Spinner","India",1],
["Zaheer Khan","Fast bowler","India",1],
["Sourav Ganguly","Batter","India",1],
["Rahul Dravid","Batter","India",1],
["Adam Gilchrist","Wicketkeeper","Australia",1.5],
["Matthew Hayden","Batter","Australia",1],
["Ricky Ponting","Batter","Australia",1],
["Michael Hussey","Batter","Australia",1],
["Andrew Symonds","All-rounder","Australia",1],
["Sanath Jayasuriya","All-rounder","Sri Lanka",1],
["Mahela Jayawardene","Batter","Sri Lanka",1],
["Kumar Sangakkara","Wicketkeeper","Sri Lanka",1],
["Tillakaratne Dilshan","All-rounder","Sri Lanka",1],
["Chaminda Vaas","Fast bowler","Sri Lanka",0.75],
["Daniel Vettori","Spinner","New Zealand",0.75],
["Brendon McCullum","Wicketkeeper","New Zealand",1.5],
["Ross Taylor","Batter","New Zealand",1],
["Daniel Christian","All-rounder","Australia",0.75],
["Kevin Pietersen","Batter","England",1],
["Jacques Kallis","All-rounder","South Africa",1.5],
["Herschelle Gibbs","Batter","South Africa",0.75],
["Shaun Tait","Fast bowler","Australia",0.75],
["Ashish Nehra","Fast bowler","India",0.75],
["Munaf Patel","Fast bowler","India",0.5],
["Pragyan Ojha","Spinner","India",0.75],
["Murali Kartik","Spinner","India",0.5],
["Robin Uthappa","Wicketkeeper","India",1]
];
const rooms = new Map();
const code = () => crypto.randomBytes(3).toString("hex").toUpperCase();
const cleanName = s => String(s || "").trim().slice(0,24);
const shuffle = a => { const x=a.slice(); for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];} return x; };
function publicRoom(r){return {code:r.code,name:r.name,hostId:r.hostId,status:r.status,purse:r.purse,activeTeams:r.activeTeams,humans:r.humans,players:r.players,current:r.current,bid:r.bid,highest:r.highest,passed:[...r.passed],sold:r.sold,participants:[...r.participants.values()].map(p=>({id:p.id,name:p.name,team:p.team,host:p.host})),log:r.log.slice(-40),xi:r.xi,endVotes:[...r.endVotes],botStrategy:r.botStrategy,maxSquadSize:r.maxSquadSize,maxReleases:r.maxReleases,releases:r.releases,botTeams:[...r.botTeams],timerSeconds:r.timerSeconds,timerEndsAt:r.timerEndsAt,lastResult:r.lastResult};}
function emitRoom(r){io.to(r.code).emit("state",publicRoom(r));}
function squadCount(r,t){return r.sold.filter(x=>x.team===t).length;}
function releaseCount(r,t){return r.releases.filter(x=>x.team===t).length;}
function remaining(r,t){return r.purse-r.sold.filter(x=>x.team===t).reduce((a,x)=>a+x.price,0)-r.releases.filter(x=>x.team===t).reduce((a,x)=>a+x.originalPrice,0)+r.releases.filter(x=>x.team===t).reduce((a,x)=>a+x.refund,0);}
function log(r,t){r.log.push({at:new Date().toISOString(),text:t});}
function currentPlayer(r){return r.players[r.current];}
function activeHumanTeams(r){return new Set([...r.participants.values()].map(p=>p.team));}
function startClock(r){clearTimeout(r.clock);r.timerEndsAt=Date.now()+r.timerSeconds*1000; r.clock=setTimeout(()=>finishCurrent(r,"timer"),r.timerSeconds*1000);emitRoom(r);}
function finishCurrent(r,reason){if(r.status!=="auction"||!currentPlayer(r))return;const pl=currentPlayer(r);if(r.highest!==null){const w=r.highest;r.sold.push({player:pl.name,role:pl.role,team:w,price:r.bid,playerId:pl.id});r.lastResult={player:pl.name,status:"SOLD",team:w,price:r.bid};log(r,`${pl.name} SOLD to ${TEAMS[w][0]} for ₹${r.bid.toFixed(2)} Cr${reason==="timer"?" (timer expired)":""}.`);}else{r.lastResult={player:pl.name,status:"UNSOLD",team:null,price:0};log(r,`${pl.name} marked UNSOLD${reason==="timer"?" (no bid before timer expired)":""}.`);}r.current++;r.bid=0;r.highest=null;r.passed.clear();r.botActed.clear();if(r.current<r.players.length)startClock(r);else{clearTimeout(r.clock);r.timerEndsAt=null;log(r,"All players have been processed.");}emitRoom(r);scheduleBots(r);}
function botTeams(r){const humans=activeHumanTeams(r);return r.activeTeams.filter(t=>r.botTeams.has(t)&&!humans.has(t));}
function scheduleBots(r){if(r.botTimer||r.status!=="auction"||!currentPlayer(r))return;r.botTimer=setTimeout(()=>{r.botTimer=null;botTurn(r);},700);}
function botTurn(r){if(r.status!=="auction"||!currentPlayer(r))return;const p=currentPlayer(r);for(const t of botTeams(r)){if(t===r.highest||r.passed.has(t)||r.botActed.has(t))continue;if(squadCount(r,t)>=r.maxSquadSize||(p.blockedTeams||[]).includes(t)){r.passed.add(t);r.botActed.add(t);continue;}const next=r.highest===null?p.base:r.bid+0.5;const mult={conservative:2.5,balanced:5,aggressive:8}[r.botStrategy]||5;const ceiling=p.base*mult;if(next<=ceiling+1e-9&&remaining(r,t)>=next){r.bid=next;r.highest=t;r.botActed.add(t);log(r,`${TEAMS[t][0]} bot bid ₹${next.toFixed(2)} Cr for ${p.name}.`);startClock(r);emitRoom(r);scheduleBots(r);return;}r.passed.add(t);r.botActed.add(t);log(r,`${TEAMS[t][0]} bot passed on ${p.name}.`);}emitRoom(r);}
function validHost(r,socket){return r.participants.get(socket.id)?.host===true;}
io.on("connection",socket=>{
 socket.on("createRoom",({name,host,purse,activeTeams,humans,botStrategy,maxSquadSize,maxReleases},cb=()=>{})=>{
  const roomCode=code();const ids=[...new Set((activeTeams||[]).map(Number))].filter(n=>n>=0&&n<10);const humanCount=Math.max(2,Math.min(ids.length,Number(humans)||2));
  if(ids.length<2)return cb({error:"Choose at least two active franchises."});
  const r={code:roomCode,name:cleanName(name)||"Friends Auction",hostId:socket.id,purse:Math.max(100,Math.min(2000,Number(purse)||800)),activeTeams:ids,humans:humanCount,players:shuffle(PLAYERS.map((p,i)=>({id:i,name:p[0],role:p[1],country:p[2],base:p[3]}))),current:0,bid:0,highest:null,passed:new Set(),sold:[],releases:[],maxSquadSize:Math.max(11,Math.min(50,Number(maxSquadSize)||25)),maxReleases:Math.max(0,Math.min(20,Number(maxReleases)||0)),status:"lobby",participants:new Map(),log:[],xi:{},endVotes:new Set(),botStrategy:["conservative","balanced","aggressive"].includes(botStrategy)?botStrategy:"balanced",botTeams:new Set(ids),botActed:new Set(),botTimer:null,clock:null,timerSeconds:15,timerEndsAt:null,lastResult:null};
  const first=ids[0];r.botTeams.delete(first);r.participants.set(socket.id,{id:socket.id,name:cleanName(host)||"Host",team:first,host:true});rooms.set(roomCode,r);socket.join(roomCode);socket.data.room=roomCode;log(r,`${cleanName(host)||"Host"} created the room. Waiting for players in the lobby.`);cb({room:publicRoom(r),id:socket.id});emitRoom(r);
 });
 socket.on("joinRoom",({code:raw,name,team},cb=()=>{})=>{const r=rooms.get(String(raw||"").toUpperCase());if(!r)return cb({error:"Room not found. Check the code and try again."});if(r.status!=="lobby")return cb({error:"The auction has already started; new players cannot join."});const t=Number(team);if(!r.activeTeams.includes(t))return cb({error:"That franchise is not active in this room."});if(activeHumanTeams(r).has(t))return cb({error:"That franchise is already controlled by a human."});if(r.participants.size>=r.humans)return cb({error:"All human seats are filled. The host must increase the human participant limit."});
  r.botTeams.delete(t);r.botActed.delete(t);r.passed.delete(t);const person={id:socket.id,name:cleanName(name)||"Player",team:t,host:false};r.participants.set(socket.id,person);socket.join(r.code);socket.data.room=r.code;log(r,`${person.name} joined as ${TEAMS[t][0]} and took control from its bot.`);cb({room:publicRoom(r),id:socket.id});emitRoom(r);scheduleBots(r);
 });
 socket.on("selectTeam",({team},cb=()=>{})=>{const r=rooms.get(socket.data.room);if(!r)return cb({error:"Room disconnected."});if(r.status!=="lobby")return cb({error:"Teams are locked after the auction starts."});const person=r.participants.get(socket.id);if(!person)return cb({error:"You are not in this room."});const t=Number(team);if(!r.activeTeams.includes(t))return cb({error:"That franchise is not active in this room."});if([...r.participants.values()].some(p=>p.id!==socket.id&&p.team===t))return cb({error:"That franchise is already selected by another player."});const old=person.team;person.team=t;r.botTeams.delete(t);r.botTeams.add(old);log(r,`${person.name} selected ${TEAMS[t][0]}.`);cb({ok:true});emitRoom(r);});
 socket.on("startAuction",(_,cb=()=>{})=>{const r=rooms.get(socket.data.room);if(!r)return cb({error:"Room disconnected."});if(!validHost(r,socket))return cb({error:"Only the host can start the auction."});if(r.status!=="lobby")return cb({error:"The auction has already started."});if(r.participants.size<2)return cb({error:"At least two human players must join before the auction can start."});if(r.participants.size>r.humans)return cb({error:"The human participant limit has been exceeded."});r.status="auction";log(r,"Host started the auction. Good luck!");startClock(r);cb({ok:true});emitRoom(r);scheduleBots(r);});
 socket.on("roomInfo",({code:raw},cb=()=>{})=>{const r=rooms.get(String(raw||"").toUpperCase());if(!r)return cb({error:"Room not found."});const humans=activeHumanTeams(r);cb({ok:true,activeTeams:r.activeTeams,teams:r.activeTeams.map(t=>({team:t,occupied:humans.has(t),bot:r.botTeams.has(t)})),humanSlots:r.humans-r.participants.size});});
 socket.on("hostBot",({team,enabled},cb=()=>{})=>{const r=rooms.get(socket.data.room);if(!r)return cb({error:"Room disconnected."});if(!validHost(r,socket))return cb({error:"Only the host can change bot control."});const t=Number(team);if(!r.activeTeams.includes(t))return cb({error:"Franchise is not active."});if(activeHumanTeams(r).has(t))return cb({error:"A human currently controls this franchise."});if(enabled){r.botTeams.add(t);r.passed.delete(t);r.botActed.delete(t);log(r,`${TEAMS[t][0]} is now controlled by a bot.`);}else{r.botTeams.delete(t);r.passed.delete(t);r.botActed.delete(t);log(r,`${TEAMS[t][0]} bot control disabled; franchise is vacant.`);}cb({ok:true});emitRoom(r);scheduleBots(r);});
 socket.on("action",({type,team,increment},cb=()=>{})=>{const r=rooms.get(socket.data.room);if(!r)return cb({error:"Room disconnected."});const person=r.participants.get(socket.id);if(!person)return cb({error:"You are not in this room."});if(r.status!=="auction")return cb({error:"Auction is not active."});const pl=currentPlayer(r);if(!pl)return cb({error:"Player list completed."});if(Number(team)!==person.team)return cb({error:"You can only control your selected franchise."});
  if(type==="bid"){if(squadCount(r,person.team)>=r.maxSquadSize)return cb({error:`Your franchise has reached its ${r.maxSquadSize}-player squad limit.`});if((pl.blockedTeams||[]).includes(person.team))return cb({error:"Your franchise cannot rebuy a player it previously released."});if(r.passed.has(person.team))return cb({error:"Your franchise has passed on this player."});if(r.highest===person.team)return cb({error:"Your franchise is already the highest bidder."});const inc=[0.25,0.75,1].includes(Number(increment))?Number(increment):0.5;const amount=r.highest===null?pl.base:r.bid+inc;if(remaining(r,person.team)<amount)return cb({error:"Insufficient purse."});r.bid=amount;r.highest=person.team;r.botActed.clear();log(r,`${TEAMS[person.team][0]} bid ₹${amount.toFixed(2)} Cr for ${pl.name}.`);startClock(r);}
  else if(type==="pass"){if(r.highest===person.team)return cb({error:"Highest bidder cannot pass while holding the bid."});r.passed.add(person.team);log(r,`${TEAMS[person.team][0]} passed on ${pl.name}.`);}
  else if(type==="close"){if(!person.host)return cb({error:"Only the host can close bidding."});if(r.highest===null)return cb({error:"No bid exists. Use the timer or mark the player UNSOLD."});if(!r.activeTeams.filter(t=>t!==r.highest).every(t=>r.passed.has(t)))return cb({error:"Every other active franchise must pass before the host closes the sale."});finishCurrent(r,"host");cb({ok:true});return;}
  else if(type==="forceUnsold"){if(!person.host)return cb({error:"Only the host can force a player UNSOLD."});if(r.highest!==null)return cb({error:"A player with an active bid cannot be marked UNSOLD."});finishCurrent(r,"host");cb({ok:true});return;}
  else if(type==="timerSetting"){if(!person.host)return cb({error:"Only the host can change the timer."});const n=Number(increment);if(![10,15,20,30].includes(n))return cb({error:"Choose 10, 15, 20 or 30 seconds."});r.timerSeconds=n;log(r,`Host set the bidding timer to ${n} seconds.`);startClock(r);}
  else if(type==="endRequest"){r.endVotes.add(socket.id);log(r,`${person.name} requested to end the auction.`);if([...r.participants.keys()].every(id=>r.endVotes.has(id))){r.status="finished";clearTimeout(r.clock);log(r,"All human participants agreed. Auction ended.");}}
  else if(type==="endReject"){r.endVotes.clear();log(r,`${person.name} declined the end request. Auction continues.`);}
  else return cb({error:"Unknown action."});cb({ok:true});emitRoom(r);if(type==="bid")scheduleBots(r);
 });
 socket.on("releasePlayer",({playerId},cb=()=>{})=>{const r=rooms.get(socket.data.room);if(!r)return cb({error:"Room disconnected."});const person=r.participants.get(socket.id);if(!person)return cb({error:"You are not in this room."});if(r.status!=="auction")return cb({error:"Players can only be released while the auction is active."});const soldIndex=r.sold.findIndex(x=>x.playerId===Number(playerId)&&x.team===person.team);if(soldIndex<0)return cb({error:"That player is not in your franchise squad."});if(releaseCount(r,person.team)>=r.maxReleases)return cb({error:"Your franchise has reached its player-release limit."});const [item]=r.sold.splice(soldIndex,1);const player=r.players.find(x=>x.id===item.playerId)||{id:item.playerId,name:item.player,role:item.role,country:"Unknown",base:0};player.blockedTeams=[...new Set([...(player.blockedTeams||[]),person.team])];player.base=player.base||Math.min(item.price,2);r.players.push(player);const refund=Number((item.price*0.8).toFixed(2));r.releases.push({player:item.player,playerId:item.playerId,team:person.team,originalPrice:item.price,refund});log(r,TEAMS[person.team][0]+" released "+item.player+"; 80% refund ₹"+refund.toFixed(2)+" Cr. The player returned to the auction pool.");cb({ok:true,refund});emitRoom(r);});
 socket.on("saveXI",({playerIds},cb=()=>{})=>{const r=rooms.get(socket.data.room);if(!r)return cb({error:"Room disconnected."});const person=r.participants.get(socket.id);if(!person)return cb({error:"You are not in this room."});if(r.status!=="finished")return cb({error:"Playing XI can be saved after the auction has ended."});const ids=[...new Set((playerIds||[]).map(Number))];if(ids.length!==11)return cb({error:"Select exactly 11 different players."});const squad=r.sold.filter(x=>x.team===person.team);const chosen=ids.map(id=>squad.find(x=>x.playerId===id));if(chosen.some(x=>!x))return cb({error:"Your XI can only contain players purchased by your franchise."});const keepers=chosen.filter(x=>x.role==="Wicketkeeper").length;const batters=chosen.filter(x=>x.role==="Batter").length;const bowlers=chosen.filter(x=>["Fast bowler","Spinner","All-rounder"].includes(x.role)).length;const allrounders=chosen.filter(x=>x.role==="All-rounder").length;if(!keepers)return cb({error:"Your XI must include at least one wicketkeeper."});if(batters<3)return cb({error:"Your XI needs at least 3 specialist batters."});if(bowlers<5)return cb({error:"Your XI needs at least 5 bowling options (including all-rounders)."});if(!allrounders)return cb({error:"Your XI must include at least one all-rounder."});r.xi[person.team]=ids;log(r,TEAMS[person.team][0]+" saved their Playing XI.");cb({ok:true});emitRoom(r);});
 socket.on("disconnect",()=>{const r=rooms.get(socket.data.room);if(!r)return;const person=r.participants.get(socket.id);if(person){log(r,`${person.name} disconnected.`);r.participants.delete(socket.id);r.endVotes.clear();r.botTeams.add(person.team);emitRoom(r);scheduleBots(r);}});
});
app.get("/health",(req,res)=>res.json({ok:true,rooms:rooms.size}));server.listen(PORT,()=>console.log(`Friends IPL Auction running on port ${PORT}`));
