import fs from "node:fs";
const src="node_modules/@ffmpeg/core/dist/umd",dst="public/ffmpeg";
try{fs.mkdirSync(dst,{recursive:true});for(const f of ["ffmpeg-core.js","ffmpeg-core.wasm"])fs.copyFileSync(`${src}/${f}`,`${dst}/${f}`);console.log("FFmpeg core copied to",dst)}catch(e){console.warn("FFmpeg core copy skipped; CDN fallback will be used:",e.message)}
