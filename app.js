const search=document.getElementById('archive-search');
if(search){
 const select=document.getElementById('archive-category');
 const more=document.getElementById('archive-more');
 const count=document.getElementById('archive-count');
 const empty=document.getElementById('archive-empty');
 const entries=[...document.querySelectorAll('[data-entry]')];
 let limit=24;
 function update(){
   const q=search.value.trim().toLocaleLowerCase();
   const matches=entries.filter(item=>item.dataset.search.toLocaleLowerCase().includes(q)&&(!select.value||item.dataset.category.split('|').includes(select.value)));
   const visible=new Set(matches.slice(0,limit));
   entries.forEach(item=>item.hidden=!visible.has(item));
   count.textContent=`找到 ${matches.length} 篇记录，显示 ${Math.min(limit,matches.length)} 篇。`;
   more.hidden=matches.length<=limit;empty.hidden=matches.length!==0;
 }
 search.addEventListener('input',()=>{limit=24;update();});select.addEventListener('change',()=>{limit=24;update();});
 more.addEventListener('click',()=>{limit+=24;update();});
 update();
}
document.getElementById('load-survey')?.addEventListener('click',()=>{
 const wrapper=document.querySelector('[data-form]');
 const frame=document.createElement('iframe');frame.src=wrapper.dataset.form;frame.title='校友活动建议 Google 表单';frame.loading='lazy';frame.referrerPolicy='strict-origin-when-cross-origin';wrapper.replaceChildren(frame);
});
