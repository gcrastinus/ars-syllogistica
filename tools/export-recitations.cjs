// Append or refresh the section models in the course's full plain-text export.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const output=process.argv[2];if(!output)throw Error('Pass the generated course text file.');
const ctx={window:{}};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../recitation-sections.js'),'utf8'),ctx);
const header='RECITATION TABLET BY STUDY CARD';
function plain(s){return s.replace(/<[^>]*>/g,'').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'");}
const result=[header];
for(const parts of Object.values(ctx.window.RecitationSections))for(const part of parts){
  result.push('',plain(part.title));
  for(const [key,title] of [['brief','Brief Outline'],['full','Full Study'],['mastery','Mastery']]){
    if(part[key])result.push(title,...part[key].map((line,n)=>(n+1)+'. '+plain(line)));
  }
}
const original=fs.readFileSync(output,'utf8').split('\n'+header+'\n')[0].trimEnd();
fs.writeFileSync(output,original+'\n\n'+result.join('\n')+'\n');
