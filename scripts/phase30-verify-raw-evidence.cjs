'use strict';
// Byte-integrity guard only. Never executes archived source or payloads.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {execFileSync}=require('node:child_process');
function verifyRawEvidence(){
 const root=path.resolve(__dirname,'..'),relative='phases/PHASE-30-RICH-MEDIA-ATTACHMENTS/evidence-002/',dir=path.join(root,relative);
 const state=JSON.parse(fs.readFileSync(path.join(dir,'uat-preflight-20261204.json'),'utf8'));
 const groups=[
  [state.preflightReadBatching?.benchmark,'preflight-read-batching-20261205.json','preflight-read-benchmark-20261205.source.txt'],
  [state.nativePreflightCostMeasurement?.benchmark,'native-preflight-cost-20261205.json','native-preflight-cost-20261205.source.txt'],
  [state.sealedCopyBatching?.benchmark,'sealed-copy-batching-20261205.json','sealed-copy-batching-20261205.source.txt'],
 ];
 const files=[];
 for(const [metadata,receipt,source]of groups){
  if(!metadata||metadata.receipt!==receipt||metadata.sourceSnapshot!==source)throw Error('RAW_EVIDENCE_METADATA_SCOPE');
  for(const [name,expected]of [[receipt,metadata.sha256],[source,metadata.sourceSha256]]){
   if(typeof expected!=='string'||!/^[a-f0-9]{64}$/.test(expected))throw Error('RAW_EVIDENCE_HASH_DECLARATION');
   const file=path.join(dir,name),info=fs.lstatSync(file);
   if(!info.isFile()||info.size<1||info.size>1048576)throw Error('RAW_EVIDENCE_FILE_SCOPE:'+name);
   const bytes=fs.readFileSync(file),actual=crypto.createHash('sha256').update(bytes).digest('hex');
   if(actual!==expected)throw Error('RAW_EVIDENCE_BYTES_MISMATCH:'+name);
   files.push(relative+name);
  }
 }
 const attributes=execFileSync('git',['check-attr','text','--',...files],{cwd:root,encoding:'utf8'}).trim().split(/\r?\n/);
 if(attributes.length!==files.length||files.some((file,i)=>attributes[i]!==file+': text: unset'))throw Error('RAW_EVIDENCE_TEXT_CONVERSION_NOT_DISABLED');
 return files.length;
}
module.exports={verifyRawEvidence};
if(require.main===module){try{console.log('Raw Phase30 benchmark bytes and Git preservation verified: '+verifyRawEvidence()+' files');}catch(error){console.error(error.message);process.exitCode=1;}}
