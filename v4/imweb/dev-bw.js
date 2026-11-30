/* 게시판 글쓰기(구인구직/매매): 제목 앞의 [종목/지역] 을 직접 입력하지 않고 선택 상자로 고른다.
   고른 값은 제목 칸 맨 앞에 [종목/지역] 으로 들어가고, 저장되는 제목 모양은 그대로다(목록·글 보기 화면이 이 값을 읽는다).
   종목·지역 선택지는 아래 KIND, AREA 를 고치면 된다 */
(function(){
var D=document,W=window;
if(!/^\/jobs(\/|$)/i.test(location.pathname)||!/[?&]bmode=write/.test(location.search))return;
var KIND=["줄넘기","합기도","태권도","검도","문화센터"];
var AREA=["서울","부산","대구","인천","광주","대전","울산","세종","경기","강원","충북","충남","전북","전남","경북","경남","제주"];
var RE=/^\s*\[([^\]\/]*)\/([^\]]*)\]\s*/;
function mk(t,c,x){var e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function sel(label,list){var s=mk("select","jc-tsel-s");s.setAttribute("aria-label",label);var o=mk("option","",label);o.value="";s.appendChild(o);list.forEach(function(v){var x=mk("option","",v);x.value=v;s.appendChild(x)});return s}
function fire(el){["input","change","keyup"].forEach(function(t){var e;try{e=new Event(t,{bubbles:!0})}catch(_){e=D.createEvent("Event");e.initEvent(t,!0,!0)}el.dispatchEvent(e)})}
function build(inp){
if(inp.getAttribute("data-jc-tsel"))return;inp.setAttribute("data-jc-tsel","1");
var st=mk("style");st.textContent=".jc-tsel{display:flex;align-items:center;gap:8px;width:100%}.jc-tsel .jc-tsel-s{flex:none;height:40px;padding:0 32px 0 12px;border:1px solid #ddd;border-radius:8px;background:#fff url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\") no-repeat right 10px center/14px;-webkit-appearance:none;appearance:none;font-size:15px;color:#333;cursor:pointer}.jc-tsel .jc-tsel-s:invalid,.jc-tsel .jc-tsel-s.is-empty{color:#999}.jc-tsel input{flex:1 1 auto;min-width:0;width:auto!important}";
(D.head||D.documentElement).appendChild(st);
var k=sel("종목",KIND),a=sel("지역",AREA),box=mk("div","jc-tsel");
inp.parentNode.insertBefore(box,inp);box.appendChild(k);box.appendChild(a);box.appendChild(inp);
/* 수정할 때: 이미 있는 [종목/지역] 을 읽어 선택해 둔다 */
var m=(inp.value||"").match(RE);if(m){KIND.indexOf(m[1].trim())>-1&&(k.value=m[1].trim());AREA.indexOf(m[2].trim())>-1&&(a.value=m[2].trim())}
function paint(){k.classList.toggle("is-empty",!k.value);a.classList.toggle("is-empty",!a.value)}
function apply(){paint();var rest=(inp.value||"").replace(RE,"");inp.value="["+(k.value||"종목")+"/"+(a.value||"지역")+"] "+rest;fire(inp)}
k.addEventListener("change",apply);a.addEventListener("change",apply);paint();
if(k.value&&a.value)return;if(!RE.test(inp.value||""))apply();
}
var n=0;(function wait(){var i=D.getElementById("post_subject");if(i){try{build(i)}catch(e){W.console&&console.error("[jcw] board write",e)}return}if(++n<80)setTimeout(wait,125)})();
})();
