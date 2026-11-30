/* 게시판 글 보기(구인구직/매매) = 아임웹 기본 게시판 글 보기 화면을 읽어 이 디자인으로 그린다.
   제목·분류·작성자·날짜·본문·첨부·수정/삭제·댓글·이전/다음 글은 아임웹 것을 그대로 쓰고(옮겨 담기), 겉모습만 바꾼다.
   제목 앞의 [종목/지역] 은 떼어 내 종목·지역 칸으로 보여 준다 */
(function(){
var D=document,W=window,PAGES=/^\/jobs(\/|$)/i;
if(!PAGES.test(location.pathname)||!/[?&]bmode=view/.test(location.search))return;
if(D.body&&D.body.classList.contains("admin"))return;
function $(s,e){return(e||D).querySelector(s)}function $$(s,e){return[].slice.call((e||D).querySelectorAll(s))}
function mk(t,c,x){var e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function txt(e){return e?(e.textContent||"").replace(/\s+/g," ").trim():""}
function own(e){return e?[].filter.call(e.childNodes,function(n){return n.nodeType===3}).map(function(n){return n.nodeValue}).join(" ").replace(/\s+/g," ").trim():""}
function proxy(src,el){var h=src.getAttribute("href")||"";if(h&&!/^(#|javascript:)/i.test(h))el.setAttribute("href",h);else{el.setAttribute("href","#");el.addEventListener("click",function(e){e.preventDefault();src.click()})}return el}
var st=mk("style");st.id="jc-bv-css";st.textContent=[
".jcw-bv-on [data-widget-type=\"board\"] .board_view:not(.jc-bv-keep){display:none!important}",
".jcw-bv .board-detail-head{align-items:flex-start!important}",
".jcw-bv .board-detail-head .v3-st{margin:0}",
".jcw-bv .jc-bv-body{margin-top:32px;font-size:16px;line-height:1.8;color:var(--body);word-break:keep-all;overflow-wrap:anywhere}",
".jcw-bv .jc-bv-body,.jcw-bv .jc-bv-body p{font-size:16px;line-height:1.8}",
".jcw-bv .jc-bv-keep{padding:0!important;margin:0!important;border:0!important}",
".jcw-bv .jc-bv-reply .holder{width:24px;height:24px;overflow:hidden;display:flex!important;align-items:center;justify-content:center}",
".jcw-bv .jc-bv-reply .holder input[type=file]{position:absolute!important;inset:0;width:100%!important;height:100%!important;opacity:0!important;cursor:pointer}",
".jcw-bv .jc-bv-body img{max-width:100%!important;height:auto!important}",
".jcw-bv .jc-bv-dl+.jc-bv-body{margin-top:32px}",
".jcw-bv .jc-bv-tools:empty{display:none}",
".jcw-bv .jc-bv-reply{border-radius:20px;padding:32px}",
".jcw-bv .jc-bv-reply .btn-gruop-wrap{display:none!important}",
".jcw-bv .jc-bv-reply .comment_section,.jcw-bv .jc-bv-reply .comment-block{margin:0!important;padding:0!important;border:0!important;background:none!important}",
".jcw-bv .jc-bv-reply .comment_list{margin-top:16px}",
".jcw-bv .jc-bv-reply .comment_list:empty{display:none}",
".jcw-bv .jc-bv-reply .comment_list>*{padding:14px 0!important;border-top:1px solid #dfe6f0!important;background:none!important}",
".jcw-bv .jc-bv-reply .comment_textarea{margin-top:16px!important;padding:0!important;border:0!important;background:none!important}",
".jcw-bv .jc-bv-reply .textarea_block{position:relative;background:#fff!important;border:1px solid #dfe6f0!important;border-radius:12px!important;padding:16px 16px 64px!important}",
".jcw-bv .jc-bv-reply textarea{width:100%!important;min-height:72px!important;border:0!important;outline:0!important;background:none!important;padding:0!important;font-size:15px!important;resize:vertical;box-shadow:none!important}",
".jcw-bv .jc-bv-reply .textarea_block>.btn-primary{position:absolute!important;right:12px;bottom:12px;float:none!important;border-radius:999px!important;padding:8px 20px!important;height:auto!important;font-size:15px!important;font-weight:500!important;background:var(--primary)!important;border-color:var(--primary)!important;color:#fff!important}",
".jcw-bv .jc-bv-reply .textarea_block .holder{position:absolute!important;left:16px;bottom:18px}",
".jcw-bv .board-detail-list>div a{display:flex;align-items:center;gap:8px;color:var(--body);font-weight:500;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}",
".jcw-bv .board-detail-list>div a b{flex:none;color:var(--gray);font-weight:500}",
".jcw-bv .board-detail-list>div a span{overflow:hidden;text-overflow:ellipsis}"
].join("\n");
function tag(h){return h.replace(/(^|,|\n)\.jcw-bv/g,"$1.jcw:not(#_#_#_).jcw-bv")}
st.textContent=tag(st.textContent);
function list(bv){var r=null;$$(".table_bottom a",bv).some(function(a){if(txt(a)==="목록"){r=a;return!0}return!1});return r}
function build(w,bv){
var title=$(".board-title .view_tit",bv),cat=title&&$(".category",title),raw=own(title)||txt(title).replace(txt(cat),"").trim();
var m=raw.match(/^\[([^\]\/]+)\/([^\]]+)\]\s*/),kind=m?m[1].trim():"",area=m?m[2].trim():"",name=m?raw.slice(m[0].length).trim():raw;
var sum=$(".board_summary",bv),who=txt($(".write",sum)),date=txt($(".date",sum)).replace(/-/g,"."),hit=txt($(".hit-count",sum)).replace(/[^0-9]/g,"");
var root=mk("div","jcw jcw-b jcw-bv"),ct=mk("div","ct jcw-b"),cs=mk("div","contents jcw-b"),sec=mk("div","v3-sec jcw-b"),s=mk("section","board contain"),bd=mk("div","board-detail");
root.appendChild(ct);ct.appendChild(cs);cs.appendChild(sec);sec.appendChild(s);s.appendChild(bd);
/* 목록으로 */
var la=list(bv),top=mk("div","board-detail-top"),back=mk("a","v3-back"),vh=$(".jcw .top-visual h1"),label=(vh?txt(vh):"")||txt($(".board_name a",sum))||"게시판";
back.appendChild(mk("i","icon-back"));back.appendChild(mk("span","",label+" 목록"));la?proxy(la,back):back.setAttribute("href",location.pathname);top.appendChild(back);bd.appendChild(top);
/* 제목 */
var hd=mk("div","board-detail-head"),h2=mk("h2","h3 v3-st",name),meta=[txt(cat),date,who?"작성자 "+who:"",hit?"조회 "+hit:""].filter(Boolean).join(" · ");
hd.appendChild(h2);hd.appendChild(mk("p","date v3-sd",meta));bd.appendChild(hd);
/* 본문 */
var cont=mk("div","board-detail-cont");bd.appendChild(cont);
if(kind||area){var dl=mk("ul","v3-dl v3-dl-line jc-bv-dl");[["지역",area],["종목",kind]].forEach(function(p){if(!p[1])return;var li=mk("li");li.appendChild(mk("b","",p[0]));li.appendChild(mk("span","",p[1]));dl.appendChild(li)});cont.appendChild(dl)}
var body=$(".board_txt_area",bv);if(body){body.classList.add("jc-bv-body");cont.appendChild(body)}
/* 수정·삭제 등: 아임웹이 권한에 따라 보여 주는 버튼만 */
var tools=mk("p","mt-4 jc-bv-tools");$$(".tools.txt a",sum).forEach(function(a){var t=txt(a);if(!t)return;tools.appendChild(proxy(a,mk("a","btn btn-primary-outline btn-sm mr-2",t==="지우기"?"삭제":t)))});cont.appendChild(tools);
/* 답글 = 아임웹 댓글을 그대로 옮겨 담는다 */
var cm=$("#comment_area",bv);if(cm){var box=mk("div","box bg-primary-bg mt-5 jc-bv-reply"),n=txt($("#comment_count",cm))||"0",hb=mk("b","h5","답글 "+n);box.appendChild(hb);var keep=mk("div","board_view jc-bv-keep");keep.appendChild(cm);box.appendChild(keep);cont.appendChild(box);
var ta=$("textarea",cm);ta&&ta.setAttribute("placeholder","답글을 입력하세요");var sb=$(".textarea_block>.btn-primary",cm);sb&&txt(sb)==="작성"&&(sb.textContent="답글 등록");
var cc=$("#comment_count",cm);cc&&W.MutationObserver&&new MutationObserver(function(){hb.textContent="답글 "+(txt(cc)||"0")}).observe(cc,{childList:!0,characterData:!0,subtree:!0})}
/* 이전·다음 글 + 목록 */
var nav=mk("div","board-detail-list"),pv=mk("div","list-prev"),nx=mk("div","list-next");
$$(".list_tap a",bv).forEach(function(a){var up=!!$(".icon-arrow-up,[class*=\"arrow-up\"]",a),e=proxy(a,mk("a"));e.appendChild(mk("b","",up?"이전 글":"다음 글"));e.appendChild(mk("span","",txt(a)));(up?pv:nx).appendChild(e)});
var li=mk("a");li.appendChild(mk("i","icon-board-list","목록"));la?proxy(la,li):li.setAttribute("href",location.pathname);
nav.appendChild(pv);nav.appendChild(li);nav.appendChild(nx);bd.appendChild(nav);
bv.parentNode.insertBefore(root,bv);D.documentElement.classList.add("jcw-bv-on");
}
var tries=0;(function wait(){var w=$('[data-widget-type="board"]'),bv=w&&$(".board_view",w);if(bv&&$(".board-title",bv)){(D.head||D.documentElement).appendChild(st);try{build(w,bv)}catch(e){D.documentElement.classList.remove("jcw-bv-on");W.console&&console.error("[jcw] board view",e)}return}if(++tries<80)setTimeout(wait,125)})();
})();
