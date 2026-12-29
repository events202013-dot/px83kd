/* Booth drawings, floor plan and route finding. Shared by the TV, phone and sign pages. */
/* ---------- Booth drawings. Origin (0,0) = the point on the floor under the middle of the object ---------- */
const INK='#3B1046';
const sh=(rx,ry=9,y=0)=>`<ellipse cx="0" cy="${y}" rx="${rx}" ry="${ry}" fill="${INK}" opacity=".18"/>`;
const flower=(x,y,r,c,d)=>`<g transform="translate(${x} ${y}) scale(${r/20})">`+[0,72,144,216,288].map(a=>`<path d="M0,0C-13,-7 -11,-23 0,-24C11,-23 13,-7 0,0Z" fill="${c}" transform="rotate(${a})"/>`).join('')+[0,72,144,216,288].map(a=>`<path d="M0,-4V-13" stroke="${d}" stroke-width="2" transform="rotate(${a})"/>`).join('')+`<circle r="4.5" fill="#FFD35C" stroke="none"/></g>`;
const petals=(n,l,c,d)=>Array.from({length:n},(_,i)=>`<g transform="rotate(${i*360/n})"><path d="M0,0C${-l*.42},${-l*.35} ${-l*.34},${-l*.88} 0,${-l}C${l*.34},${-l*.88} ${l*.42},${-l*.35} 0,0Z" fill="${c}" stroke="${d}" stroke-width="2"/></g>`).join('');
const star=(x,y,r,c)=>`<path transform="translate(${x} ${y}) scale(${r/10})" d="M0,-10C1.2,-3 3,-1.2 10,0C3,1.2 1.2,3 0,10C-1.2,3 -3,1.2 -10,0C-3,-1.2 -1.2,-3 0,-10Z" fill="${c}" stroke="none"/>`;
const bot=(x,y,k,c,d)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M0,-84V-94" fill="none"/><circle cx="0" cy="-97" r="5" fill="#FFD35C"/><rect x="-27" y="-84" width="54" height="38" rx="12" fill="${c}"/><path d="M-27,-58v2a10 10 0 0 0 10 10h34a10 10 0 0 0 10 -10v-2z" fill="${d}" stroke="none"/><rect x="-27" y="-84" width="54" height="38" rx="12" fill="none"/><rect x="-19" y="-76" width="38" height="20" rx="9" fill="${INK}"/><circle cx="-8" cy="-66" r="4.5" fill="#A8F0FF" stroke="none"/><circle cx="8" cy="-66" r="4.5" fill="#A8F0FF" stroke="none"/><rect x="-22" y="-44" width="44" height="26" rx="7" fill="#FFF8EF"/><path d="M-9,-31h18" stroke="#E5286B"/><path d="M-22,-36c-12,0 -14,8 -14,14M22,-36c12,0 14,8 14,14" fill="none"/><rect x="-31" y="-20" width="62" height="20" rx="10" fill="#7B5AA6"/><circle cx="-19" cy="-10" r="5" fill="#FFF8EF"/><circle cx="0" cy="-10" r="5" fill="#FFF8EF"/><circle cx="19" cy="-10" r="5" fill="#FFF8EF"/></g>`;
const cone=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-12,-4L-3,-34H3L12,-4Z" fill="#FF8A3D"/><path d="M-8.4,-16h16.8l-2.6,-9h-11.6z" fill="#FFF8EF"/><rect x="-17" y="-5" width="34" height="7" rx="2" fill="#FF8A3D"/></g>`;
const bag=(x,y,k,a,b)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M0,-38C-10,-24 -24,-8 -30,2C-18,10 -4,13 7,12Z" fill="${a}"/><path d="M0,-38C12,-26 24,-12 31,-2C24,6 16,10 7,12Z" fill="${b}"/><path d="M-2,-26L5,6" stroke="#FFF8EF" stroke-width="2" stroke-dasharray="4 4" fill="none"/></g>`;
const tagS=(x,y,c,d,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0,-12V0" stroke-width="2" fill="none"/><path d="M-8,4L-3,0H3L8,4V32H-8Z" fill="${c}"/><path d="M-8,20H8V32H-8Z" fill="${d}" stroke="none"/><path d="M-8,4L-3,0H3L8,4V32H-8Z" fill="none"/></g>`;

const ICON={
info:`${sh(54,8)}<path d="M0,-70V-30" stroke-width="7" fill="none"/><circle cy="-82" r="28" fill="#2F7FC1"/><circle cy="-95" r="4.5" fill="#fff" stroke="none"/><path d="M0,-84V-68" stroke="#fff" stroke-width="8"/><path d="M-50,-34H50V0H-50Z" fill="#F0588A"/><path d="M-54,-40H54V-30H-54Z" fill="#FFF8EF"/><path d="M-30,-18H30M-18,-9H18" stroke="#FFD6E2" stroke-width="4"/>`,
gallery:`<path d="M-122,-84H122" stroke-width="5"/>${[-80,0,80].map((x,i)=>`<g transform="translate(${x} 0)"><path d="M-14,-84L0,-74L14,-84" stroke-width="2" fill="none"/><rect x="-33" y="-74" width="66" height="62" rx="2" fill="${['#B5713F','#5A1A66','#B5713F'][i]}"/><rect x="-26" y="-67" width="52" height="48" fill="${['#BFE9FA','#FFE3A3','#CFEFD8'][i]}" stroke-width="2"/>${[`<rect x="-17" y="-56" width="20" height="37" fill="#FFF8EF" stroke-width="2"/><rect x="3" y="-47" width="15" height="28" fill="#FF9DB8" stroke-width="2"/><path d="M-12,-50H-2M-12,-43H-2M-12,-36H-2M-12,-29H-2M7,-41H14M7,-34H14M7,-27H14" stroke="#2F7FC1" stroke-width="2.5"/>`,`<path d="M0,-19V-40M0,-32L-9,-41M0,-30L9,-40" stroke="#8A4E28" stroke-width="4" fill="none"/><circle cx="-10" cy="-46" r="8" fill="#3FA37C" stroke-width="2"/><circle cx="10" cy="-46" r="8" fill="#3FA37C" stroke-width="2"/><circle cy="-53" r="9" fill="#5CC096" stroke-width="2"/>`,`<circle cx="-9" cy="-46" r="6" fill="#E0A565" stroke-width="2"/><path d="M-19,-19v-8a10 11 0 0 1 20 0v8z" fill="#E5286B" stroke-width="2"/><circle cx="10" cy="-43" r="5.5" fill="#B5713F" stroke-width="2"/><path d="M1,-19v-6a9 10 0 0 1 18 0v6z" fill="#FFD35C" stroke-width="2"/>`][i]}</g>`).join('')}`,
quest:`${sh(52,8)}<g transform="rotate(-4 0 -50)"><rect x="-52" y="-112" width="104" height="104" rx="12" fill="#3B1046"/><rect x="-43" y="-103" width="86" height="80" rx="5" fill="#BFE9FA" stroke-width="2"/><path d="M-43,-34C-20,-44 20,-44 43,-34V-28a5 5 0 0 1 -5 5H-38a5 5 0 0 1 -5 -5Z" fill="#8FD6A0" stroke-width="2"/><path d="M-7,-34C-3,-46 -4,-56 -4,-62L-20,-74M4,-62L20,-74M7,-34C3,-46 4,-56 4,-62" stroke="#8A4E28" stroke-width="6" fill="none"/><circle cx="-22" cy="-78" r="14" fill="#3FA37C" stroke-width="2.5"/><circle cx="22" cy="-78" r="14" fill="#3FA37C" stroke-width="2.5"/><circle cy="-86" r="16" fill="#5CC096" stroke-width="2.5"/>${flower(-20,-78,9,'#FF5B8E','#7B1440')}${flower(4,-90,9,'#FF9DB8','#B3184F')}${flower(23,-76,9,'#FFD35C','#C76A10')}<circle cy="-15.500" r="3" fill="#FFF8EF" stroke="none"/></g>${star(-56,-104,9,'#FFD35C')}${star(58,-96,11,'#FFD35C')}${star(60,-30,7,'#E5286B')}`,
wc:`<g fill="#fff" stroke="none"><circle cx="-24" cy="-84" r="11"/><path d="M-41,-68h34v31h-7v31h-7.500v-27h-5v27h-7.500v-31h-7z"/><circle cx="24" cy="-84" r="11"/><path d="M16,-68h16l14,38h-11v24h-7.500v-24h-7v24h-7.500v-24h-11z"/></g><path d="M0,-94V-6" stroke="#fff" stroke-width="5"/>`,
castle:`${sh(98,10)}<rect x="-92" y="-34" width="184" height="34" rx="15" fill="#FF7F8F"/>
 <path d="M-58,-30V-98a11 11 0 0 1 22 0a11 11 0 0 1 24 0a12 12 0 0 1 24 0a11 11 0 0 1 24 0a11 11 0 0 1 22 0V-30Z" fill="#8FD8F7"/>
 <path d="M-27,-30V-58a27 27 0 0 1 54 0V-30Z" fill="#6B2A7A"/><path d="M-14,-30V-54a14 14 0 0 1 28 0V-30Z" fill="#FFD35C"/>
 ${[-1,1].map(s=>`<g transform="scale(${s} 1)"><rect x="50" y="-122" width="38" height="96" rx="10" fill="#FFD35C"/><path d="M74,-120h4a9 9 0 0 1 9 9V-36a9 9 0 0 1 -9 9h-4z" fill="#F5A94A" stroke="none"/><rect x="50" y="-122" width="38" height="96" rx="10" fill="none"/><path d="M44,-118C56,-126 64,-146 69,-166C74,-146 82,-126 94,-118C80,-110 58,-110 44,-118Z" fill="#E5286B"/><rect x="61" y="-94" width="16" height="22" rx="8" fill="${INK}"/><path d="M69,-166V-180" fill="none"/></g><path d="M${69*s},-182l${20*s},7l${-20*s},7z" fill="#9A6BE0"/>`).join('')}
 <path d="M-46,-33V-2M0,-33V-2M46,-33V-2" stroke="#C93D6B" fill="none"/><path d="M-78,-24h14M-32,-24h14M14,-24h14M60,-24h14" stroke="#FFC9D0" fill="none"/>`,
five:`${sh(62,10,4)}${bag(-34,-2,.95,'#3FA37C','#2A7F66')}${bag(34,-4,.95,'#FFD35C','#EFA63C')}${bag(0,8,.95,'#E5286B','#B3184F')}${bag(0,-44,.95,'#8FD8F7','#58A9DB')}${bag(52,-66,.62,'#B58AF0','#8A5CD0')}<path d="M30,-84c6,-12 14,-17 24,-18" stroke-dasharray="3 7" fill="none"/>`,
jenga:`${sh(52,9)}${(()=>{let s='',y=0;const L='#E0A565',D='#C07F44',P=['#FF7F8F','#8FD8F7','#FFD35C'];for(let i=0;i<8;i++){y-=15;if(i%2===0){s+=`<rect x="-38" y="${y}" width="76" height="15" rx="2.5" fill="${L}"/><path d="M-28,${y+8}h22M4,${y+10}h24" stroke="${D}" stroke-width="2" fill="none"/>`}else{for(let j=0;j<3;j++){if((i===3&&j===0)||(i===5&&j===1))continue;s+=`<rect x="${-38+j*25.3}" y="${y}" width="25.3" height="15" rx="2.5" fill="${P[(i+j)%3]}"/>`}}}return s})()}<rect x="-14" y="-137" width="30" height="16" rx="2.5" fill="#FFD35C" transform="rotate(-9 0 -129)"/>`,
obstacle:`${sh(58,9)}<path d="M-56,0L-20,-42H30L58,0Z" fill="#FF7F8F"/><path d="M-20,-42H30L24,-30H-30Z" fill="#FFB3BC"/><path d="M-38,-8L-17,-32M-12,-8L-3,-32M14,-8L11,-32M38,-8L25,-32" stroke="#FFF8EF" fill="none"/>${bot(5,-40,.86,'#8FD8F7','#58A9DB')}${cone(-48,6,.9)}${cone(54,7,.9)}`,
soccer:`${sh(54,8)}<path d="M-8,-70H52V0H-8Z" fill="#FFF8EF" opacity=".75" stroke="none"/><path d="M4,-70V0M16,-70V0M28,-70V0M40,-70V0M-8,-56H52M-8,-42H52M-8,-28H52M-8,-14H52" stroke="#B9A2CC" stroke-width="1.6" fill="none"/><path d="M-8,0V-70H52V0" fill="none" stroke-width="5"/>${bot(-28,2,.74,'#FFD35C','#EFA63C')}<g transform="translate(22 -9)"><circle r="12" fill="#fff"/><path d="M0,-5l5,3.6l-2,6h-6l-2,-6z" fill="${INK}" stroke-width="1"/><path d="M0,-5V-12M5,-1.4l6.5,-2M3,4.6l4,6M-3,4.6l-4,6M-5,-1.4l-6.5,-2" stroke-width="2" fill="none"/></g>`,
soccerwide:`<ellipse cx="0" cy="-34" rx="34" ry="17" fill="none" stroke="#fff"/><path d="M0,-92V2" stroke="#fff" fill="none"/><path d="M62,-86H122V0H62Z" fill="#FFF8EF" opacity=".75" stroke="none"/><path d="M77,-86V0M92,-86V0M107,-86V0M62,-69H122M62,-52H122M62,-35H122M62,-18H122" stroke="#B9A2CC" stroke-width="1.6" fill="none"/><path d="M62,0V-86H122V0" fill="none" stroke-width="5"/>${bot(-88,2,.92,'#FFD35C','#EFA63C')}${bot(58,2,.84,'#FF9DB8','#E5286B')}<g transform="translate(-26 -11)"><circle r="14" fill="#fff"/><path d="M0,-6l6,4.200l-2.400,7h-7.200l-2.400,-7z" fill="${INK}" stroke-width="1"/><path d="M0,-6V-14M6,-1.600l7.500,-2.400M3.600,5.400l4.600,7M-3.600,5.400l-4.600,7M-6,-1.600l-7.500,-2.400" stroke-width="2" fill="none"/></g>`,
foosball:[-82,0,82].map(x=>`<g transform="translate(${x} 0)">${sh(34,6)}<path d="M-25,-18V0M25,-18V0" stroke-width="6" fill="none"/><path d="M-33,-30H33V-12H-33Z" fill="#B5713F"/><path d="M-27,-78H27L33,-30H-33Z" fill="#E0A565"/><path d="M-21,-72H21L26,-36H-26Z" fill="#3FA37C"/><path d="M-23.5,-54H23.5" stroke="#CDEFD9" stroke-width="2"/><ellipse cx="0" cy="-54" rx="7" ry="5" fill="none" stroke="#CDEFD9" stroke-width="2"/><path d="M-40,-64H36M-38,-45H42" stroke-width="3" fill="none"/><path d="M-40,-64h-5M42,-45h5" stroke="#E5286B" stroke-width="7"/>${[-12,0,12].map(q=>`<rect x="${q-3}" y="-69" width="6" height="10" rx="2" fill="#E5286B" stroke-width="1.5"/><rect x="${q-3}" y="-50" width="6" height="10" rx="2" fill="#8FD8F7" stroke-width="1.5"/>`).join('')}</g>`).join(''),
wishing:`${[-118,-39,40,119].map((x,i)=>`<g transform="translate(${x} 0)"><ellipse cy="0" rx="20" ry="6" fill="#7B5AA6"/><path d="M0,0V-26" stroke-width="6" fill="none"/><path d="M-21,-58L21,-58L17,-24H-17Z" fill="#E5286B"/><path d="M-15,-52H15L12.5,-30H-12.5Z" fill="${['#FFF3C9','#D8F3FF','#FFE0EA','#E9DCFF'][i]}" stroke-width="2"/><path d="M0,-36c-9,-6 -6,-13 0,-9c6,-4 9,3 0,9z" fill="#E5286B" stroke="none"/></g>`).join('')}`,
wishcard:`${sh(86,8)}<rect x="-100" y="-128" width="200" height="104" rx="8" fill="#4A1D6B"/><path d="M-92,-100C-40,-122 30,-84 92,-112" stroke="#B5713F" stroke-width="4" fill="none"/>${tagS(-66,-96,'#FFE58A','#FF9DB8',-5)}${tagS(-32,-94,'#FF9DB8','#FFD08A',4)}${tagS(2,-90,'#BDF0FF','#FFE58A',-3)}${tagS(36,-90,'#FFE58A','#FF7FA8',5)}${tagS(68,-94,'#D8BEFF','#FF9DB8',-4)}${star(-84,-112,7,'#fff')}${star(86,-50,7,'#fff')}${star(18,-114,5,'#FFD35C')}<path d="M-60,-24V0M60,-24V0" stroke-width="7" fill="none"/>`,
panels:`<g transform="translate(-48 0) skewY(-5)">${sh(38,6)}<path d="M-27,-14V0M27,-14V0" stroke-width="5" fill="none"/><rect x="-36" y="-86" width="72" height="74" rx="4" fill="#FFF8EF"/><rect x="-29" y="-79" width="58" height="40" fill="#BFE9FA" stroke-width="2"/><path d="M-22,-57L-2,-72L18,-57Z" fill="#E0A565" stroke-width="2.5"/><path d="M-16,-57V-42H12V-57" fill="#B5713F" stroke-width="2.5"/><path d="M-12,-42V-38M8,-42V-38" stroke-width="2.5"/><path d="M-28,-30H24M-28,-22H10" stroke="#A98BC0" stroke-width="3"/></g>
 <g transform="translate(48 0) skewY(5)">${sh(38,6)}<path d="M-27,-14V0M27,-14V0" stroke-width="5" fill="none"/><rect x="-36" y="-86" width="72" height="74" rx="4" fill="#FFF8EF"/><rect x="-29" y="-79" width="58" height="40" fill="#FFE3A3" stroke-width="2"/><path d="M0,-40V-58M0,-52L-9,-60M0,-50L9,-60" stroke="#8A4E28" stroke-width="4" fill="none"/><circle cx="-9" cy="-64" r="8" fill="#3FA37C" stroke-width="2"/><circle cx="9" cy="-64" r="8" fill="#3FA37C" stroke-width="2"/><circle cx="0" cy="-70" r="8" fill="#5CC096" stroke-width="2"/><path d="M-26,-30H28M-26,-22H14" stroke="#A98BC0" stroke-width="3"/></g>`,
gift:`${sh(64,9)}<rect x="-58" y="-34" width="62" height="34" rx="4" fill="#8FD8F7"/><path d="M-34,-34V0" stroke="#FFF8EF" stroke-width="9"/><path d="M-34,-34c-14,-14 -22,0 0,0c22,0 14,-14 0,0" fill="#FFF8EF"/><rect x="-18" y="-58" width="72" height="58" rx="5" fill="#E5286B"/><path d="M40,-56h9a4 4 0 0 1 4 4V-4a4 4 0 0 1 -4 4h-9z" fill="#B3184F" stroke="none"/><rect x="-18" y="-58" width="72" height="58" rx="5" fill="none"/><rect x="-24" y="-72" width="84" height="20" rx="5" fill="#FF5B8E"/><path d="M11,-72h14V0h-14z" fill="#FFD35C"/><path d="M18,-72C-8,-104 -22,-72 18,-72C58,-72 44,-104 18,-72Z" fill="#FFD35C"/><circle cx="18" cy="-74" r="6" fill="#EFA63C"/>`,
register:`${sh(44,8)}<rect x="-40" y="-112" width="80" height="108" rx="8" fill="#B5713F"/><rect x="-31" y="-98" width="62" height="86" rx="3" fill="#FFF8EF" stroke-width="2.5"/><path d="M-17,-118h34v18h-34z" fill="#8FD8F7"/><circle cx="0" cy="-119" r="6" fill="#8FD8F7"/>${[-80,-58,-36].map((y,i)=>`<path d="M-23,${y}l5,6l9,-11" stroke="#E5286B" stroke-width="4.5" fill="none"/><path d="M-1,${y+1}h${[22,16,20][i]}" stroke="#A98BC0" stroke-width="4.5"/>`).join('')}<g transform="translate(40 -22) rotate(32)"><path d="M-7,-62H7V4L0,18L-7,4Z" fill="#FFD35C"/><path d="M-7,-62H7V-50H-7Z" fill="#E5286B"/><path d="M-3,11.500L0,18L3,11.500Z" fill="${INK}"/></g>`,
glitter:`${sh(50,8)}<g transform="translate(0 -54)"><circle r="50" fill="#FFF8EF"/>${petals(8,48,'#F0588A','#B3184F')}<g transform="rotate(22.5)">${petals(8,36,'#FFB03A','#C76A10')}</g>${petals(8,25,'#5CC9C0','#1F7A7A')}<circle r="7" fill="#6A35B8"/><circle r="2.5" fill="#FFD35C" stroke="none"/>${[0,1,2,3,4,5,6,7].map(i=>`<circle cx="${43*Math.cos((i+.5)*Math.PI/4)}" cy="${43*Math.sin((i+.5)*Math.PI/4)}" r="3.2" fill="#6A35B8" stroke="none"/>`).join('')}</g>${star(-48,-102,9,'#FFD35C')}${star(50,-98,11,'#FFD35C')}${star(54,-14,7,'#fff')}`,
ketupat:`${sh(44,8)}<path d="M-6,-12C-16,4 -34,2 -46,-8C-34,-12 -22,-16 -12,-20ZM6,-12C14,6 34,4 48,-10C34,-12 22,-16 12,-20Z" fill="#FFD35C"/><path d="M0,-96C-4,-112 -18,-118 -32,-112C-24,-104 -12,-98 0,-92C8,-104 20,-112 36,-104C28,-96 14,-92 2,-90" fill="#E5286B"/><g transform="translate(0 -54) scale(1 1.04) rotate(45)"><rect x="-31" y="-31" width="62" height="62" rx="6" fill="#FFE28A"/>${[0,1,2,3].map(i=>[0,1,2,3].map(j=>(i+j)%2?`<rect x="${-31+i*15.5}" y="${-31+j*15.5}" width="15.5" height="15.5" fill="#F0588A" stroke="none"/>`:'').join('')).join('')}<path d="M-15.5,-31V31M0,-31V31M15.5,-31V31M-31,-15.5H31M-31,0H31M-31,15.5H31" stroke-width="2" fill="none"/><rect x="-31" y="-31" width="62" height="62" rx="6" fill="none"/></g>`,
badge:`${sh(56,8)}<g transform="translate(25 -66)"><circle r="34" fill="#2F7FC1"/><circle r="26" fill="#FFF8EF" stroke-width="2"/>${petals(6,21,'#8FD8F7','#2F7FC1')}<circle r="5" fill="#FFD35C" stroke-width="2"/></g><g transform="translate(-23 -40)"><circle r="38" fill="#C8203F"/><circle r="30" fill="#FFF3D0" stroke-width="2"/>${petals(8,26,'#FF9DB8','#E5286B')}<g transform="rotate(22)">${petals(6,16,'#F0588A','#B3184F')}</g><circle r="4.5" fill="#FFD35C" stroke-width="2"/></g><g transform="translate(42 -14) rotate(52)"><path d="M-6,-34H6V14L0,27L-6,14Z" fill="#FFD35C"/><path d="M-6,14L0,27L6,14Z" fill="#FFE9C4"/><path d="M-2.5,21.5L0,27L2.5,21.5Z" fill="#E5286B"/></g>`,
xiangqi:`${sh(62,8)}${bot(2,-30,.8,'#8FD8F7','#58A9DB')}<path d="M-52,-34H52L66,-2H-66Z" fill="#E0A565"/><path d="M-66,-2H66V6H-66Z" fill="#B5713F"/><path d="M-44,-26H46M-50,-14H54M-26,-34L-33,-2M0,-34V-2M26,-34L33,-2" stroke-width="2" fill="none"/>${[[-34,-24,'#E5286B','仕'],[34,-22,INK,'将']].map(([x,y,c,t])=>`<g transform="translate(${x} ${y})"><g transform="scale(.78)"><circle cy="6" r="31" fill="#B5713F"/><circle r="31" fill="#FFE9C4"/><circle r="25" fill="none" stroke="${c}" stroke-width="2.500"/><text y="12.500" text-anchor="middle" font-family="MapSerifSC,serif" font-size="35" font-weight="900" fill="${c}" stroke="none">${t}</text></g></g>`).join('')}`,
chess:`${sh(60,8)}${bot(30,-28,.74,'#FFD35C','#EFA63C')}<path d="M-50,-30H50L64,-2H-64Z" fill="#FFF8EF"/><path d="M-64,-2H64V6H-64Z" fill="#7B5AA6"/>${[0,2,4].map(i=>`<path d="M${-50+i*16.700},-30h16.700l${(-50+(i+1)*16.700)*.140},14h-${16.700*1.140}z" fill="#9A7CC4" stroke="none"/>`).join('')}${[1,3,5].map(i=>`<path d="M${(-50+i*16.700)*1.140},-16h${16.700*1.140}l${(-50+(i+1)*16.700)*.140},14h-${16.700*1.280}z" fill="#9A7CC4" stroke="none"/>`).join('')}<path d="M-50,-30H50L64,-2H-64Z" fill="none"/>
 <g transform="translate(-16 -8)"><path d="M-25,-16C-25,-44 -5,-48 -5,-62C-14,-60 -22,-52 -31,-54C-39,-57 -38,-66 -32,-72C-24,-80 -20,-92 -5,-99L-4,-111L7,-100C28,-92 35,-62 27,-16Z" fill="#8FD8F7"/><path d="M7,-100C28,-92 35,-62 27,-16H14C22,-56 18,-86 7,-100Z" fill="#58A9DB" stroke="none"/><path d="M-25,-16C-25,-44 -5,-48 -5,-62C-14,-60 -22,-52 -31,-54C-39,-57 -38,-66 -32,-72C-24,-80 -20,-92 -5,-99L-4,-111L7,-100C28,-92 35,-62 27,-16Z" fill="none"/><circle cx="-10" cy="-81" r="3.200" fill="${INK}" stroke="none"/><rect x="-31" y="-17" width="64" height="15" rx="6" fill="#58A9DB"/></g>
 <g transform="translate(44 -2) scale(.62)"><path d="M-12,-12C-5,-24 -6,-32 -6,-38H6C6,-32 5,-24 12,-12Z" fill="#FF7F8F"/><circle cy="-47" r="11.5" fill="#FF7F8F"/><rect x="-16" y="-13" width="32" height="12" rx="5" fill="#E5286B"/></g>`,
photo:`${sh(56,8)}<g transform="translate(26 -22) rotate(8)"><rect x="-27" y="-34" width="54" height="60" rx="3" fill="#fff"/><rect x="-21" y="-28" width="42" height="38" fill="#FFE3A3" stroke-width="2"/>${flower(0,-9,15,'#E5286B','#7B1440')}</g><g transform="translate(-10 -58)"><path d="M-20,-34h26l7,12h-40z" fill="#7B5AA6"/><rect x="-48" y="-25" width="92" height="60" rx="11" fill="#FF7F8F"/><path d="M-48,16H44V24a11 11 0 0 1 -11 11H-37a11 11 0 0 1 -11 -11z" fill="#E5286B" stroke="none"/><rect x="-48" y="-25" width="92" height="60" rx="11" fill="none"/><circle cx="-4" cy="6" r="24" fill="#FFF8EF"/><circle cx="-4" cy="6" r="16" fill="#4A1D6B"/><path d="M-13,2A11 11 0 0 1 -4,-5" stroke="#A8F0FF" stroke-width="4" fill="none"/><rect x="25" y="-17" width="12" height="9" rx="3" fill="#FFD35C" stroke-width="2.500"/></g>${star(44,-88,13,'#FFD35C')}${star(60,-66,7,'#fff')}${star(-58,-96,8,'#fff')}`
};
ICON.courses=`${sh(50,8)}<path d="M-34,0L-28,-30M34,0L28,-30" stroke-width="5" fill="none"/><rect x="-46" y="-118" width="92" height="90" rx="6" fill="#B5713F"/><rect x="-39" y="-111" width="78" height="76" rx="3" fill="#FFE9C7" stroke-width="2.500"/>
 <g transform="translate(-20 -92) rotate(-6)"><rect x="-14" y="-12" width="28" height="24" rx="2" fill="#8FD8F7" stroke-width="2"/><path d="M-8,-3H8M-8,4H4" stroke-width="2"/></g><circle cx="-20" cy="-104" r="3.500" fill="#E5286B" stroke-width="1.500"/>
 <g transform="translate(19 -91) rotate(5)"><rect x="-14" y="-12" width="28" height="24" rx="2" fill="#B4E6C0" stroke-width="2"/><circle cx="-5" cy="0" r="4.500" fill="#FFD35C" stroke-width="1.500"/><circle cx="5" cy="0" r="4.500" fill="#FF9DB8" stroke-width="1.500"/></g><circle cx="19" cy="-103" r="3.500" fill="#2F7FC1" stroke-width="1.500"/>
 <g transform="translate(0 -55)"><path d="M0,10C-14,0 -20,-7 -20,-14a9.500 9.500 0 0 1 20,-4a9.500 9.500 0 0 1 20,4C20,-7 14,0 0,10Z" fill="#E5286B" stroke-width="2.500"/></g>`;
/* Information & Registration: the clipboard with an "i" badge */
ICON.inforeg=`${ICON.register}<g transform="translate(34 -112)"><circle r="20" fill="#2F7FC1" stroke-width="3"/><circle cy="-9" r="3.500" fill="#fff" stroke="none"/><path d="M0,-2V11" stroke="#fff" stroke-width="6"/></g>`;
const HAND=`<path d="M-5,2V-13a4.500 4.500 0 0 1 9 0V-3l9,2.200q5.500,1.600 4.700,7l-1.600,8q-1,4.800 -6,4.800h-8q-3.500,0 -5.500,-3l-7.600,-10q-2.400,-3.600 .400,-5.400q2.600,-1.400 5.600,1.400z"/>`;
/* ---------- Where things stand on the map (from the floor plan) ---------- */
const ZONE={ // tint = floor, mat = booth, band = sign and labels
heritage:{tint:'#E0646E',mat:'#FFE4BC',band:'#8E1622'},
roots:{tint:'#E1F6E5',mat:'#B4E6C0',band:'#1D7348'},
wishes:{tint:'#DEF3FD',mat:'#AFE1F8',band:'#14639A'},
bloom:{tint:'#C4C7CE',mat:'#EEEFF2',band:'#4A4F5A'}};
const AREAS=[ // where each zone is on the floor, and where its sign hangs
['heritage','M130,362H400V930H130Z',265,930],['heritage','M500,668H616V888H500Z',558,888],
['roots','M622,668H940V888H622Z',781,888],['wishes','M917,270H1279V436H917Z',1098,437],
['bloom','M911,468H1285V640H911Z',1098,642],['bloom','M1060,668H1638V888H1060Z',1349,888]];
const ZW=[264,112,312,350,370,560]; // widest each zone sign may be
const PINK='#FBCBDB', A='heritage', R='roots', W='wishes', B='bloom';
const MAP={
courses:{c:[1664,452,126,190,PINK],i:['courses',1727,566,.84],l:[1727,604],t:[1778,462],f:19,w:120},
register:{c:[1654,680,136,192,PINK],i:['inforeg',1718,788,.8],l:[1722,830],t:[1774,690],f:19,w:128},
redeem:{c:[1450,276,240,146,PINK],i:['gift',1564,372,1.02],l:[1570,397],t:[1674,286]},
toilet:{c:[510,358,212,48,'#2F5FB3'],i:['wc',552,405,.42],l:[632,383],t:[706,368],wc:1},
panels:{z:A,c:[508,680,100,192],i:['gallery',558,782,.36],l:[558,826],t:[594,690],f:20,n:3,w:96},
castle:{z:A,c:[142,376,246,262],i:['castle',265,572,1.02],l:[265,600],t:[376,386]},
jenga:{z:A,s:[330,790,64],i:['jenga',330,834,.84],l:[330,872],t:[378,736],f:25},
five:{z:A,s:[200,790,64],i:['five',199,822,.84],l:[200,872],t:[152,736],f:25},
badge:{z:R,c:[838,680,96,192],i:['badge',886,796,.7],l:[886,836],t:[922,690],f:21,w:96},
glitter:{z:R,c:[630,680,96,192],i:['glitter',678,790,.72],l:[678,836],t:[714,690],f:21,w:96},
ketupat:{z:R,c:[734,680,96,192],i:['ketupat',782,790,.72],l:[782,836],t:[818,690],f:21,w:96},
wishing:{z:W,c:[929,284,338,130],i:['wishing',1067,357,.92],l:[1098,387],t:[1253,294],p:'wishcard'},
obstacle:{z:B,c:[1125,478,150,132],i:['obstacle',1200,540,.56],l:[1200,578],t:[1261,488],f:19,w:146},
soccer:{z:B,c:[921,478,192,132],i:['soccerwide',1017,546,.56],l:[1017,580],t:[1099,488],p:'soccer',f:22,n:2},
chess:{z:B,c:[1072,680,128,192],i:['chess',1135,782,.82],l:[1136,826],t:[1186,690],f:23},
xiangqi:{z:B,c:[1214,680,128,192],i:['xiangqi',1278,782,.82],l:[1278,826],t:[1328,690],f:23},
tree:{z:B,c:[1356,680,128,192],i:['quest',1419,792,.86],l:[1420,836],t:[1470,690],f:24},
photo:{z:B,c:[1498,680,128,192],i:['photo',1561,796,.88],l:[1562,836],t:[1612,690],f:24},
foosball:{c:[520,424,344,152,'#E9E1EF'],i:['foosball',692,530,1.02],l:[692,552],t:[848,434]}
};
for(const m of Object.values(MAP)){if(m.z)(m.c||m.s).push(ZONE[m.z].mat)}
/* groups used on the phone list and for "nearest to you" */
const GROUPS=[A,R,W,B,'services','more'], groupOf=i=>MAP[i].z||(i==='foosball'?'more':'services');
const FLOOR='M118,352H700V16H1440V250H1802V956H118Z';
/* open spaces where nobody can walk. The first two sit behind the logo and the QR code on the TV, so only the phone draws them */
const VOIDS=[];

const LANGS=['en','zh','ms','ta'], htmlLang=l=>l==='zh'?'zh-Hans':l;
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
/* ---------- walking paths: points on the floor, and which ones connect ---------- */
const HERE=[1560,612], Y=475, L=646;
const N={here:HERE,r1:[1410,604],y1:[1410,Y],y2:[1470,449],hw:[1728,447],w0:[1097,458],g1:[888,Y],g0:[888,L],h2:[1500,L],
 c0:[450,L],c1:[450,500],ct:[450,384],h1:[330,L+16],h0:[200,L+16],fe:[1000,L],ex:[1000,710],ra:[1410,L],
 register:[1722,662],rg0:[1644,662],courses:[1648,546],redeem:[1570,447],toilet:[478,384],panels:[558,L+16],lpanels:[558,L],wishing:[1097,452],obstacle:[1200,462],soccer:[1017,462],foosball:[692,610],castle:[414,500],five:[200,712],jenga:[330,712],
 glitter:[678,L+16],lglitter:[678,L],ketupat:[782,L+16],lketupat:[782,L],badge:[886,L+16],lbadge:[886,L],chess:[1136,L+16],lchess:[1136,L],xiangqi:[1278,L+16],lxiangqi:[1278,L],tree:[1420,L+16],ltree:[1420,L],photo:[1562,L+16],lphoto:[1562,L]};
const E='here-r1 here-courses here-rg0 rg0-register here-lphoto here-h2 r1-y1 r1-ra y1-y2 y2-redeem redeem-hw y1-obstacle obstacle-w0 w0-wishing w0-soccer soccer-g1 g1-g0 c0-c1 c1-castle c1-ct ct-toilet c0-h1 h1-h0 h1-jenga h0-five c0-lpanels lpanels-lglitter lglitter-lketupat lketupat-lbadge lbadge-g0 lglitter-foosball g0-fe fe-ex fe-lchess lchess-lxiangqi lxiangqi-ra ra-ltree ltree-h2 h2-lphoto lphoto-register lglitter-glitter lketupat-ketupat lbadge-badge lchess-chess lxiangqi-xiangqi ltree-tree lphoto-photo lpanels-panels'.split(' ').map(e=>e.split('-'));
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
/* does a straight line between two points cross a booth? */
const blocked=(a,b)=>{for(let t=0;t<=1;t+=.04){const x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t;for(const i of Object.keys(MAP)){const m=MAP[i];if(m.c?x>m.c[0]&&x<m.c[0]+m.c[2]&&y>m.c[1]&&y<m.c[1]+m.c[3]:dist([x,y],m.s)<m.s[2])return true}}return false};
/* shortest walk from a place (a name, or an [x,y] point) to a booth */
function route(from,to){const n={...N},e=[...E];let s=from;
 if(Array.isArray(from)){let best=null;for(const[a,b]of E){const A=N[a],B=N[b],l=dist(A,B)**2,t=Math.max(0,Math.min(1,((from[0]-A[0])*(B[0]-A[0])+(from[1]-A[1])*(B[1]-A[1]))/l)),q=[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t],d=dist(from,q)+(blocked(from,q)?1e4:0);if(!best||d<best[0])best=[d,q,a,b]}
  s='me';n.me=from;n.q=best[1];e.push(['me','q'],['q',best[2]],['q',best[3]])}
 if(s===to)return null;
 const D={[s]:0},P={},Q=new Set(Object.keys(n));
 while(Q.size){let u=null;for(const k of Q)if(D[k]!==undefined&&(u===null||D[k]<D[u]))u=k;if(u===null||u===to)break;Q.delete(u);
  for(const[a,b]of e){const v=a===u?b:b===u?a:null;if(v&&Q.has(v)){const d=D[u]+dist(n[u],n[v]);if(D[v]===undefined||d<D[v]){D[v]=d;P[v]=u}}}}
 const r=[n[to]];let k=to;while(k!==s){k=P[k];r.unshift(n[k])}
 const u=r.filter((p,i)=>!i||dist(p,r[i-1])>3);if(u.length<2)return[u[0],[u[0][0],u[0][1]+6]];
 return u.filter((p,i)=>{const a=u[i-1],b=u[i+1];return!a||!b||Math.abs((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]))>1})}
let start='here'; // TV never changes this; the phone does
const startPoint=()=>start==='here'?HERE:Array.isArray(start)?start:N[start];
function mark(quick){document.querySelectorAll('.booth').forEach(g=>{const on=g.dataset.id===open;g.classList.toggle('on',on);g.setAttribute('aria-pressed',on)});
 const p=open&&route(start,open),d=p?roundPath(p):'';document.querySelectorAll('#route path').forEach(q=>q.setAttribute('d',d));
 const v=document.querySelector('#rvp');v.setAttribute('d',d);if(!d)return 0;const n=v.getTotalLength();v.style.transition='none';v.style.strokeDasharray=n+' '+n;v.style.strokeDashoffset=quick?0:n;if(!quick){v.getBoundingClientRect();v.style.transition=`stroke-dashoffset ${Math.min(2.2,.5+n/700)}s .35s linear`;v.style.strokeDashoffset=0}return n}
let lang=SETTINGS.startLanguage, open=null;
const ids=Object.keys(MAP);
function roundPath(p,r=26){let d=`M${p[0]}`;for(let i=1;i<p.length-1;i++){const[a,b,c]=[p[i-1],p[i],p[i+1]],u=(m,n)=>{const l=Math.hypot(n[0]-m[0],n[1]-m[1]),k=Math.min(r,l/2)/l;return[m[0]+(n[0]-m[0])*k,m[1]+(n[1]-m[1])*k]};const s=u(b,a),e=u(b,c);d+=`L${s}Q${b} ${e}`}return d+`L${p[p.length-1]}`}
const table=(x,y,w)=>`<g transform="translate(${x} ${y})"><circle cx="${-w*.22}" cy="-44" r="10" fill="#E0A565"/><path d="M${-w*.22-15},-12v-10a15 12 0 0 1 30 0v10z" fill="#8FD8F7"/><circle cx="${w*.22}" cy="-44" r="10" fill="#B5713F"/><path d="M${w*.22-15},-12v-10a15 12 0 0 1 30 0v10z" fill="#FF9DB8"/><path d="M${-w/2},-18H${w/2}V10H${-w/2}Z" fill="#7B5AA6"/><path d="M${-w/2},-18H${w/2}V-10H${-w/2}Z" fill="#9A7CC4"/></g>`;

function drawMap(){
 const T=SCREEN[lang];
 $('#map').innerHTML=`
 <defs><pattern id="tile" width="46" height="46" patternUnits="userSpaceOnUse"><path d="M0,0H46V46" fill="none" stroke="#F3E4EC" stroke-width="2"/></pattern>
 <mask id="rv" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080"><path id="rvp" fill="none" stroke="#fff" stroke-width="40" stroke-linecap="round"/></mask></defs>
 <g stroke="${INK}" stroke-linejoin="round" stroke-linecap="round" stroke-width="3">
  ${[[10,352,604],[1802,250,706]].map(([x,y,h],k)=>`<rect x="${x}" y="${y+12}" width="108" height="${h}" rx="10" fill="#5A1A66" stroke="#5A1A66"/><rect x="${x}" y="${y}" width="108" height="${h}" rx="10" fill="${k?'#FCE3F0':'#E9E3F7'}" stroke-width="5"/>`).join('')}
  ${VOIDS.filter(v=>v[4]&&!$('#tv')).map(hole).join('')}
 <path d="${FLOOR}" transform="translate(0 16)" fill="#5A1A66" stroke="#5A1A66" stroke-width="9"/>
 <path id="floor" d="${FLOOR}" fill="#FFFAF3" stroke="none"/><path d="${FLOOR}" fill="url(#tile)" stroke="none"/>
 <path d="M406,356H494V952H406Z" fill="#F1E8F5" stroke="none"/><path d="M406,358V950M494,358V950" stroke="#B9A2CC" stroke-dasharray="2 11" stroke-width="4"/>
 <text class="n" x="459" y="790" transform="rotate(-90 459 790)" data-max="150" style="font-size:25px">${T.corridor}</text>
 <path d="M704,20H924V96H704ZM1272,20H1436V96H1272Z" fill="#E4F5EA" stroke="none"/><path d="M704,96H924M1272,96H1436" stroke="#B9A2CC" stroke-dasharray="2 11" stroke-width="4"/>
 ${[[820,1],[1362,.82]].map(([x,k])=>`<g transform="translate(${x} 57) scale(${k})"><rect x="-82" y="-22" width="164" height="44" rx="4" fill="#1F7A63" stroke-width="3"/><path d="M-58,10V-9M-66,-2L-58,-10L-50,-2" stroke="#fff" stroke-width="4.500" fill="none"/><text x="14" y="9" class="w" data-max="112" style="font-size:25px">${T.fire}</text></g>`).join('')}
 <path d="${FLOOR}" fill="none" stroke-width="9"/>
 <!-- stage --><g transform="translate(31 -144) scale(1 1.04)">
 <path d="M893,170H1241V340H893Z" fill="#6B2A7A"/>
 <path d="M893,340H1241L1254,378H880Z" fill="#E0A565"/><path d="M880,378H1254V390H880Z" fill="#B5713F"/>
 <path d="M893,170H941C947,230 930,300 921,340H893ZM1241,170H1193C1187,230 1204,300 1213,340H1241Z" fill="#E5286B"/><path d="M910,172C915,230 908,290 904,338M926,172C931,230 920,290 914,338M1224,172C1219,230 1226,290 1230,338M1208,172C1203,230 1214,290 1220,338" stroke="#B3184F" fill="none"/>
 <path d="M885,160H1249V180C1219,196 1189,196 1158,180C1128,196 1098,196 1067,180C1037,196 1007,196 976,180C946,196 916,196 885,180Z" fill="#FF5B8E"/>
 </g><text class="n" x="1098" y="239" style="font-size:27px;fill:${INK}">${T.stage}</text>
  ${VOIDS.filter(v=>!v[4]).map(hole).join('')}
  <!-- ServiceSG Centre, behind the bottom row --><path d="M500,910H1638V950H500Z" fill="#FBE6D2" stroke-width="3"/><text class="n" x="1069" y="939" data-max="560" style="font-size:25px;fill:${INK}">${T.ssg}</text>
 <!-- ServiceSG exit: greyed out, and marked as NOT an emergency exit -->
 <g transform="translate(89 -2) scale(.927 .97)"><g stroke="#A9A2B0"><rect x="927" y="782" width="112" height="166" rx="5" fill="#E2DEE6"/></g>
 <g transform="translate(983 819)"><circle r="27" fill="#fff" stroke="none"/><g stroke="#6E6776" stroke-width="5.500" fill="none"><circle cx="5" cy="-14" r="4.500" fill="#6E6776" stroke="none"/><path d="M1,-6L-4,5L5,9L3,18M-4,5L-8,12L-15,12M1,-6L-9,-5L-12,1M2,-5L8,2L14,0"/></g><circle r="27" fill="none" stroke="#C8102E" stroke-width="6.500"/><path d="M-19,-19L19,19" stroke="#C8102E" stroke-width="6.500"/></g>
 <text class="n" x="983" y="870" data-max="104" style="font-size:19px;fill:#5E5767">${T.exit[0]}</text>
 <path d="M927,880H1039V943a5 5 0 0 1 -5,5H932a5 5 0 0 1 -5,-5Z" fill="#C8102E" stroke="none"/>
 <text class="w" x="983" y="908" data-max="102" style="font-size:${lang==='zh'?22:21}px">${T.exit[1]}</text><text class="w" x="983" y="933" data-max="102" style="font-size:${lang==='zh'?22:21}px">${T.exit[2]}</text></g>
 <!-- zones -->
 ${AREAS.map(([z,d])=>`<path d="${d}" fill="${ZONE[z].tint}" stroke="${ZONE[z].band}" stroke-width="6"/>`).join('')}
 
  ${[['arena',64,556,-1],['hawker',1856,316,1]].map(([k,x,y,d])=>`<g transform="translate(${x} ${y})">${T[k].map((t,i)=>`<text class="n" y="${i*30}" data-max="98" data-grp="${k}" style="font-size:25px;fill:${INK}">${esc(t)}</text>`).join('')}<path transform="translate(0 ${T[k].length*30+4}) scale(${d} 1)" d="M-32,0H30M14,-15L32,0L14,15" fill="none" stroke="#6531B4" stroke-width="8"/></g>`).join('')}
  </g>
  <g id="booths" stroke="${INK}" stroke-linejoin="round" stroke-linecap="round" stroke-width="3">${[...ids].sort((p,q)=>(MAP[q].c||MAP[q].s)[0]-(MAP[p].c||MAP[p].s)[0]).map(booth).join('')}</g>
 <g id="zones" stroke="${INK}" stroke-linejoin="round">${AREAS.map(([z,,x,y],k)=>`<g class="zs" transform="translate(${x} ${y})" data-z="${z}" data-k="${k}"></g>`).join('')}</g>
 <g id="route" mask="url(#rv)"><path class="rb"/><path class="rd"/></g>
 <g id="here" transform="translate(${startPoint()})" stroke="${INK}" stroke-linejoin="round" stroke-width="4">
  <ellipse class="pulse" rx="26" ry="10" fill="none" stroke="#E5286B" stroke-width="5"/><ellipse rx="15" ry="6" fill="${INK}" opacity=".35" stroke="none"/>
  <g class="bob"><g transform="scale(1.15)"><path d="M0,0C-9,-18 -31,-32 -31,-56a31 31 0 0 1 62 0C31,-32 9,-18 0,0Z" fill="#E5286B"/><circle cy="-56" r="20" fill="#FFF8EF" stroke-width="3"/><g stroke-width="2">${flower(0,-55,17,'#FF5B8E','#7B1440')}</g></g></g>
  <g id="hl"></g></g>`;
 tags(); mark(true);
}
/* a void: an opening in the floor, drawn as a plain grey shape with no word */
function hole([x,y,w,h]){return`<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#A79CB8" stroke-width="3"/><path d="M${x+8},${y+8}H${x+w-8}" stroke="#7F7395" stroke-width="5" opacity=".6"/></g>`}
/* a zone sign on two lines, for the narrow spot */
const twoLines=t=>{if(!t.includes(' '))return t.slice(0,4)+'\n'+t.slice(4);const w=t.split(' ');let b=t,n=99;for(let i=1;i<w.length;i++){const a=w.slice(0,i).join(' '),c=w.slice(i).join(' '),l=Math.max(a.length,c.length);if(l<n){n=l;b=a+'\n'+c}}return b};
function booth(id){const m=MAP[id],b=BOOTHS[id][lang],[k,x,y,s]=m.i;
 const base=m.wc?`<rect class="mat2" x="510" y="363" width="212" height="48" rx="5" fill="#1B3F80"/><rect class="mat" x="510" y="358" width="212" height="48" rx="5" fill="#2F5FB3"/>`:m.c?`<rect class="mat2" x="${m.c[0]}" y="${m.c[1]+6}" width="${m.c[2]}" height="${m.c[3]}" rx="7" fill="#5A1A66" stroke-width="3"/><rect class="mat" x="${m.c[0]}" y="${m.c[1]}" width="${m.c[2]}" height="${m.c[3]}" rx="7" fill="${m.c[4]}"/><rect x="${m.c[0]+7}" y="${m.c[1]+7}" width="${m.c[2]-14}" height="${m.c[3]-14}" rx="4" fill="none" stroke="#fff" stroke-width="2.500" stroke-dasharray="1 8"/>`
  :`<circle class="mat" cx="${m.s[0]}" cy="${m.s[1]}" r="${m.s[2]}" fill="${m.s[3]}"/><circle cx="${m.s[0]}" cy="${m.s[1]}" r="${m.s[2]-7}" fill="none" stroke="#fff" stroke-width="2.500" stroke-dasharray="1 8"/>`;
 const extra=id==='wishing'?`<g transform="translate(1098 190) scale(1.32 .88)">${ICON.wishcard.replace(/<ellipse[^>]*>/,'').replace(/<path d="M-60,-24V0[^>]*>/,'')}</g>${table(1219,372,66)}`:'';
 return `<g class="booth" id="b-${id}" data-id="${id}" tabindex="0" role="button" aria-label="${esc(b.name)}">${base}${extra}<g transform="translate(${x} ${y}) scale(${s})"><g class="ic">${ICON[k]}</g></g><g class="lab" transform="translate(${m.l})" data-t="${esc(m.n?b.label.split(' ').length>=m.n+1&&m.n>2?b.label.replace(' ','\n').replace(/ (?=\S+ \S+$)/,'\n'):twoLines(b.label):b.label)}" data-f="${m.f||28}" data-w="${m.wc?112:id==='wishing'?250:m.c?m.c[2]+6:128}" data-c="${m.wc?'none':m.z?ZONE[m.z].band:'#5A1A66'}"></g>
 <g class="tap" transform="translate(${m.t})"><circle class="ring" r="23" style="animation-delay:${-(ids.indexOf(id)*.37%2.4)}s"/><circle r="23" fill="#FFD35C"/><g transform="scale(1.12) translate(-1 1)" fill="#fff" stroke-width="2.200">${HAND}</g></g></g>`}
/* name tags, shaped like the wish tags on the poster tree */
function tag(g,text,size,fill,left,flip,max){size=+size;
 if(max){for(let k=0;k<14;k++){const L=text.split('\n');g.innerHTML=L.map(t=>`<text class="w" style="font-size:${size}px">${esc(t)}</text>`).join('');if(Math.max(...[...g.children].map(t=>t.getComputedTextLength()))+size*.95<=max||size<=13)break;size-=1}}
 const L=text.split('\n'),lh=size*(lang==='ta'?1.17:1.02);
 g.innerHTML=L.map((t,i)=>`<text class="w" style="font-size:${size}px" y="${(i-(L.length-1)/2)*lh+size*.35}">${esc(t)}</text>`).join('');
 const w=Math.max(...[...g.children].map(t=>t.getComputedTextLength()))+size*.95,h=lh*L.length+size*.45,c=size*.3;
 const x0=left?(flip?-w:0):-w/2; if(left)[...g.children].forEach(t=>t.setAttribute('x',x0+w/2));
 g.insertAdjacentHTML('afterbegin',`<path class="tg" d="M${x0+c},${-h/2}H${x0+w-c}L${x0+w},${-h/2+c}V${h/2-c}L${x0+w-c},${h/2}H${x0+c}L${x0},${h/2-c}V${-h/2+c}Z" fill="${fill}" stroke-width="${fill==='none'?0:3}"/>`)}
function tags(){document.querySelectorAll('.lab').forEach(g=>tag(g,g.dataset.t,g.dataset.f-(lang==='en'||lang==='ms'?0:lang==='ta'?4:1),g.dataset.c,false,false,+g.dataset.w));
 document.querySelectorAll('.zs').forEach(g=>{const z=ZONE[g.dataset.z],t=SCREEN[lang].zones[g.dataset.z],two=g.dataset.k==='1';tag(g,two?twoLines(t):t,two?(lang==='zh'?22:18):lang==='zh'?26:21,'#FFFAF3',false,false,ZW[g.dataset.k]);g.firstElementChild.setAttribute('stroke-width',5);g.firstElementChild.setAttribute('stroke',z.band);g.querySelectorAll('text').forEach(t=>t.style.fill=z.band)});
 const h=$('#hl'),f=startPoint()[0]>1540;const up=start==='here'; // on the TV spot the label sits above the pin
 h.setAttribute('transform',up?'translate(0 -126)':`translate(${f?-38:38} -58)`);tag(h,SCREEN[lang].here,34,'#E5286B',!up,f,up?206:260);
 document.querySelectorAll('#map [data-max]').forEach(t=>{let z=+(t.dataset.s=t.dataset.s||parseFloat(t.style.fontSize));t.style.fontSize=z+'px';while(z>11&&t.getComputedTextLength()>+t.dataset.max){z-=1;t.style.fontSize=z+'px'}});
 /* lines of one sign share one size, so short words do not look bigger than long ones */
 const g={};document.querySelectorAll('#map [data-grp]').forEach(t=>{const k=t.dataset.grp;g[k]=Math.min(g[k]||99,parseFloat(t.style.fontSize))});document.querySelectorAll('#map [data-grp]').forEach(t=>t.style.fontSize=g[t.dataset.grp]+'px')}
/* fonts for each language load when first needed; measure the labels again once they arrive */
const SAMPLE={en:'Ag',zh:'Ag中',ms:'Ag',ta:'Agத'};let afterFonts=()=>{};
function needFonts(all){if(!document.fonts)return;const t=all?'Ag中த':SAMPLE[lang];Promise.allSettled(['700 24px MapCond','700 24px MapCondSC','400 24px MapDisplay','900 24px MapSerifSC','500 24px MapBody','500 24px MapBodySC'].map(f=>document.fonts.load(f,t))).then(()=>{tags();afterFonts()})}
function whenFonts(){const go=()=>{tags();afterFonts()};if(document.fonts){Promise.allSettled(['700 24px MapCond','700 24px MapCondSC','900 24px MapSerifSC','400 24px MapDisplay'].map(f=>document.fonts.load(f,'Ag中'))).then(go);document.fonts.ready.then(go)}setTimeout(go,1500);setTimeout(go,5000)}

/* ---------- QR codes ---------- */
/* phone websites in order: Cloudflare (main), then GitHub (backup) */
const siteBase=()=>[SETTINGS.mainSite,SETTINGS.backupSite,...(SETTINGS.phoneSites||[])].filter(u=>u&&u.trim()).map(u=>u.trim().replace(/^(?!https?:)/,'https://').replace(/[#?].*$/,'').replace(/\/*$/,'/'));
/* logo: a picture (e.g. the One Community, One Future logo) in a white circle in the middle; uses the strongest error correction so the code still reads */
function qrSVG(text,logo){const q=qrcode(0,logo?'H':'M');q.addData(text,'Byte');q.make();const n=q.getModuleCount();let d='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+=`M${x},${y}h1v1h-1z`;
 const c=n/2,r=n*.17,w=n*.31,lg=logo?`<circle cx="${c}" cy="${c}" r="${r}" fill="#fff"/><image href="${logo}" x="${c-w/2}" y="${c-w/3}" width="${w}" height="${w*2/3}" preserveAspectRatio="xMidYMid meet"/>`:'';
 return`<svg viewBox="-4 -4 ${n+8} ${n+8}" shape-rendering="crispEdges" role="img" aria-label="QR code"><path d="M-4,-4H${n+4}V${n+4}H-4Z" fill="#fff"/><path d="${d}" fill="#24082C"/>${lg}</svg>`}

/* small lines for the cards: zone name, and who runs the booth */
const zoneChip=i=>MAP[i].z?`<span class="chip" style="background:${ZONE[MAP[i].z].band}">${esc(SCREEN[lang].zones[MAP[i].z])}</span>`:'';
const subLine=i=>{const b=BOOTHS[i][lang],p=b.by&&PARTNERS[b.by];return(b.sub?`<span>${esc(b.sub)}</span>`:'')+(p?`<span class="by">${esc(SCREEN[lang].by)}${p.logo?`<img src="${esc(p.logo)}" alt="${esc(p.name)}">`:esc(p.name)}</span>`:'')};
const MAP_V=20;
