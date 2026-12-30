const steps=['原片与需求','拆解结构','口播定稿','分镜设计','分配制作','试剪验收','交付清单'];
const nav=document.getElementById('steps'),pane=document.getElementById('pane');
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const $=s=>pane.querySelector(s);
const clips=[
 [1,'原始商品','阿里巴巴上 9.9 元的穿戴甲','先交代商品和价格，再切成图。','M01'],
 [7,'两地套图','同一款穿戴甲，怎么做出两套适合不同市场的主图？','原图居左，右侧并排放美国和泰国市场的套图。','M02'],
 [23,'实际操作','接下来勾选产品主图、模特试戴图、工艺细节图和佩戴教程。','保留勾选过程，光标移开后再停留一秒。','R01'],
 [50,'详情页','再选首屏主视觉、核心卖点、商品细节和使用场景。','左侧屏幕保留模块选择，右侧切结果预览。','R02'],
 [70,'动态特写','让光线滑过甲面，看看猫眼的流光。','裁到甲面，保留高光完整移动的过程。','M03']
];
const roles=['物料组','录屏','剪辑','编导'];
const initial=()=>({brief:'给跨境卖家演示如何用同一款酒红猫眼穿戴甲，做出美国和泰国两套商品图。',angle:0,shot:0,copy:'',custom:false,video:'cut',owners:[0,0,1,1,0],reuse:[true,true,false,false,true],checks:[false,false,false],title:'9.9 元穿戴甲，怎么做两套跨境主图？',notes:clips.map(c=>c[3])});
let s=initial(),at=0;
const checks=['口播与界面点击同步','字幕和聚焦框没有遮挡关键信息','原工程中的文字与画面可独立修改'];
const labels=['原商品图','美泰两套图，开头和结尾共用','从图片类型弹窗开始，依次勾选四类图，停在选中状态','从详情页模块进入，勾选四项并展示预览','甲面流光特写'];
const openings=['价格反差','场景提问','效果先行'];
const order=()=>[[0,1,2,3,4],[1,0,2,3,4],[4,0,2,3,1]][s.angle];
const title=()=>['9.9 元穿戴甲，怎么做两套跨境主图？','同一款穿戴甲，美泰主图怎么做？','一束光拍出穿戴甲的猫眼效果'][s.angle];
const intro=()=>['9.9 元一盒的穿戴甲，做成跨境商品图会是什么样？','同一款穿戴甲卖到美国和泰国，主图该怎么换？','看这道光从甲面滑过去，静态主图很难讲清楚这种质感。'][s.angle];
const line=i=>i===order()[0]?s.copy:clips[i][2]+(i===0?'，先把商品链接复制进去。':'');
const clock=t=>'0'+Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
const task=i=>s.reuse[i]?'复用已有素材':i===2||i===3?'补录操作':'制作物料';
const imageOf=i=>'<img src="media/'+clips[i][0]+'.jpg" alt="'+clips[i][1]+'">';
const code=n=>String(n+1).padStart(2,'0');
const navText=()=>steps.map((t,i)=>'<button data-step="'+i+'" aria-pressed="'+(i===at)+'"><span>'+code(i)+'</span>'+t+'</button>').join('')+'<button id="reset">重置演示</button>';
const pick=(items,k,selected)=>'<div class="picker">'+items.map((v,i)=>'<button data-'+k+'="'+i+'" aria-pressed="'+(i===selected)+'">'+v+'</button>').join('')+'</div>';
const brief=()=>'<p class="muted">本次需求 · '+esc(s.brief)+'</p>';
const heading=['从一条真实教程开始','把需求拆成可验证的画面','选择开头，调整口播','按镜号核对画面与旁白','先查复用，再分派缺项','看试剪，再对照成片','检查待办，导出交付单'];
function sheet(){
 return ['IRIS Studio / 穿戴甲跨境教程 · 原型演示','发布标题　'+s.title,'制作需求　'+s.brief,'开头方向　'+openings[s.angle],'','分镜节选 · 时间标记指向原成片，演示排序可变',...order().map((i,k)=>[code(k)+'　'+clips[i][4]+'　'+clock(clips[i][0])+'　'+clips[i][1],'口播　'+line(i),'画面　'+s.notes[i],'负责人　'+roles[s.owners[i]]+' / '+task(i)+' / '+labels[i]].join('\n')),'','验收记录',...checks.map((c,i)=>(s.checks[i]?'[已核对] ':'[待核对] ')+c),'','仅为交付清单示例，未实际派单或发布。'].join('\n\n')
}
s.copy=intro();
function paint(move=false){
 nav.innerHTML=navText();
 let html='<small>STEP '+code(at)+' / 07</small><h2>'+heading[at]+'</h2>';
 if(at===0)html+='<div class="mix"><div><label><span>制作需求 · 可编辑</span><textarea rows="4" maxlength="280" id="brief">'+esc(s.brief)+'</textarea></label><p class="note">填写后会同步到后续步骤和导出文件。本示例沿用原片素材。</p><h4>口播摘录</h4><p>“阿里巴巴上 9.9 还包邮的穿戴甲……”</p></div><figure>'+imageOf(1)+'<figcaption>美图设计室 / 教程成片 · 00:07</figcaption></figure></div>';
 if(at===1)html+=brief()+[['开头','同一款商品，原图和两套成图有多大差别？','原图、成图并排，迅速交代任务。'],['实操','观众在哪里输入，具体该勾哪几项？','保留输入商品链接和勾选图片类型的画面。'],['结果','静态主图表达不了的是什么？','用甲面流光演示商品视频的价值。']].map(([a,b,c])=>'<div class="row"><b>'+a+'</b><div>'+b+'<br><span class="muted">'+c+'</span></div></div>').join('');
 if(at===2)html+=brief()+pick(openings,'angle',s.angle)+'<div class="mix"><div><label><span>第一句口播 · 可编辑</span><textarea id="copy" rows="4" maxlength="240">'+esc(s.copy)+'</textarea></label><p class="note">切换方向会替换首句，并调整分镜顺序和建议标题。实际成片保持原样。</p></div><figure>'+imageOf(order()[0])+'<figcaption>首镜 / '+clips[order()[0]][1]+'</figcaption></figure></div>';
 if(at===3){let j=order()[s.shot],c=clips[j];html+=pick(order().map((v,i)=>code(i)+' '+clips[v][1]),'shot',s.shot)+'<div class="mix"><figure>'+imageOf(j)+'<figcaption>原片 '+clock(c[0])+' · '+c[4]+'</figcaption></figure><div><small>口播</small><p>'+esc(line(j))+'</p><label><span>画面指令 · 可编辑</span><textarea rows="3" id="notes">'+esc(s.notes[j])+'</textarea></label></div></div>'}
 if(at===4)html+=brief()+'<p>勾选已有素材即可复用。取消勾选会将对应镜头列入待制作清单。</p>'+order().map(i=>'<div class="row"><b>'+clips[i][4]+'</b><label><input type="checkbox" data-reuse="'+i+'" '+(s.reuse[i]?'checked':'')+'> 已有 · '+labels[i]+'</label><select aria-label="'+clips[i][1]+'负责人" data-role="'+i+'">'+roles.map((r,j)=>'<option '+(j===s.owners[i]?'selected':'')+' value="'+j+'">'+r+'</option>').join('')+'</select></div>').join('')+'<p aria-live="polite" id="count"></p>';
 if(at===5)html+=pick(['试剪 · 25.7 秒','完整成片 · 99.6 秒'],'version',s.video==='cut'?0:1)+'<div class="mix"><video controls playsinline preload="metadata" src="media/'+s.video+'.mp4"></video><div>'+checks.map((t,i)=>'<label><input type="checkbox" data-check="'+i+'" '+(s.checks[i]?'checked':'')+'> '+t+'</label>').join('')+'<p class="note">最后一项需在剪辑工程中核实，只看视频无法判断，可保留待核对。</p></div></div>';
 if(at===6)html+='<label><span>建议发布标题 · 可编辑</span><input maxlength="100" id="title" value="'+esc(s.title)+'"></label>'+brief()+'<p>'+s.reuse.filter(Boolean).length+' 项复用 · '+s.reuse.filter(v=>!v).length+' 项待制作 · '+s.checks.filter(v=>!v).length+' 项待核对</p>'+order().map(i=>'<div class="row"><b>'+clips[i][4]+'</b><div>'+clips[i][1]+' · '+task(i)+'<br><span class="muted">'+esc(s.notes[i])+'</span></div><span>'+roles[s.owners[i]]+'</span></div>').join('')+'<details><summary style="cursor:pointer">预览完整清单</summary><pre id="preview" style="white-space:pre-wrap;overflow-wrap:anywhere"></pre></details>';
 pane.innerHTML=html+'<div class="bar actions">'+(at?'<button class="plain" data-step="'+(at-1)+'">上一步</button>':'<span class="note">示例项目 / AI 教程 11</span>')+(at===6?'<div class="bar"><button class="plain" id="copySheet">复制清单</button><a class="solid" id="export" download="IRIS-穿戴甲教程-交付清单.txt" href="#">导出清单 TXT</a></div>':'<button class="solid" data-step="'+(at+1)+'">下一步 · '+steps[at+1]+'</button>')+'</div>';
 if(at===4)count();if(at===6)prepareExport();
 if(move){pane.focus({preventScroll:true});if(document.getElementById('desk').getBoundingClientRect().top<0||innerWidth<850)document.getElementById('desk').scrollIntoView()}
}
function count(){$('#count').textContent='复用 '+s.reuse.filter(Boolean).length+' 项，待制作 '+s.reuse.filter(v=>!v).length+' 项'}
document.getElementById('desk').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 let d=b.dataset,move=false;
 if(d.step!=null){at=+d.step;move=true}
 else if(d.angle!=null){if(s.angle===+d.angle)return;s.angle=+d.angle;s.copy=intro();s.title=title();s.shot=0}
 else if(d.shot!=null)s.shot=+d.shot;
 else if(d.version!=null)s.video=+d.version?'nails':'cut';
 else if(b.id==='reset'){s=initial();s.copy=intro();at=0;move=true}
 else if(b.id==='copySheet'){
   const fallback=()=>{const pre=$('#preview');pre.parentElement.open=true;const range=document.createRange();range.selectNodeContents(pre);const selection=getSelection();selection.removeAllRanges();selection.addRange(range);b.textContent='已选中，请复制';pre.scrollIntoView({block:'center'})};
   if(navigator.clipboard)navigator.clipboard.writeText(sheet()).then(()=>{b.textContent='已复制'}).catch(fallback);else fallback();return
 }
 else return;
 if($('video'))$('video').pause();paint(move)
});
pane.addEventListener('input',({target:t})=>{
 if(['copy','brief','title'].includes(t.id))s[t.id]=t.value;
 if(t.id==='notes')s.notes[order()[s.shot]]=t.value;
 if(t.id==='title')prepareExport()
});
pane.addEventListener('change',({target:t})=>{
 const d=t.dataset;
 if(d.reuse!=null){s.reuse[+d.reuse]=t.checked;count()}
 if(d.role!=null)s.owners[+d.role]=+t.value;
 if(d.check!=null)s.checks[+d.check]=t.checked;
});
paint()

function prepareExport(){
 $('#preview').textContent=sheet();
 $('#copySheet').textContent='复制清单';
 $('#export').href='data:text/plain;charset=utf-8,'+encodeURIComponent('\ufeff'+sheet());
}
