const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert');
const home=process.env.DSH_HOME||path.join(os.homedir(),'.dsh');
const name='dsh-endfield', ref='file:../../plugins/'+name;
const profile=path.join(home,'profiles','desktop'),file=path.join(profile,'package.json');
const raw=fs.readFileSync(file,'utf8'),pkg=JSON.parse(raw),bundles=pkg.dsh.profile.bundles;
assert(path.isAbsolute(home)&&pkg.name==='dsh-profile-desktop'&&bundles.includes('@deepseek-ai/dsh-web-app'),'Unsupported desktop profile');
const install=process.argv[2]==='install';
assert(install||process.argv[2]==='uninstall','Expected install or uninstall');
const targets=[path.join(home,'plugins',name),path.join(profile,'node_modules',name)];
const src=path.join(__dirname,name);
if(install){
 assert(!pkg.dependencies[name]&&!bundles.includes(name)&&targets.every(d=>!fs.existsSync(d)),'Already present');
 assert(require(path.join(src,'package.json')).name===name);
 pkg.dependencies[name]=ref;
 bundles.push(name);
}else{
 assert(pkg.dependencies[name]===ref&&bundles.includes(name),'No matching installation');
 delete pkg.dependencies[name];
 bundles.splice(bundles.indexOf(name),1);
}
const backup=path.join(home,'backups','endfield-'+Date.now()),undo=[];
fs.mkdirSync(backup,{recursive:true});
fs.copyFileSync(file,path.join(backup,'package.json'));
try{
 for(const [i,d] of targets.entries()){
  const old=path.join(backup,String(i));
  if(install){
   fs.cpSync(src,d,{recursive:true,force:false,errorOnExist:true});
   undo.push(()=>fs.renameSync(d,old));
  }else if(fs.existsSync(d)){
   assert(!fs.lstatSync(d).isSymbolicLink()&&require(path.join(d,'package.json')).name===name);
   fs.renameSync(d,old);undo.push(()=>fs.renameSync(old,d));
  }
 }
 assert(fs.readFileSync(file,'utf8')===raw,'Profile changed during setup');
 fs.writeFileSync(file+'.endfield.tmp',JSON.stringify(pkg,null,2)+'\n',{flag:'wx'});
 fs.renameSync(file+'.endfield.tmp',file);
}catch(e){for(const rollback of undo.reverse())rollback();throw e}
console.log(install?'Installed. Restart DeepSeek Harness.':'Uninstalled.', 'Backup:',backup);
