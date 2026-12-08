import {readFileSync} from 'node:fs';
const lock=readFileSync('package-lock.json').toString('base64');
const chunks=lock.match(/.{1,1500}/g)||[];
chunks.forEach((part,i)=>console.log('LABFLOW_LOCK_'+i+'/'+chunks.length+':'+part));
