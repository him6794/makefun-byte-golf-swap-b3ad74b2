import{readFileSync as r,writeFileSync as w,mkdirSync as m,readdirSync as d}from"node:fs";
let i,o,p;i=process.env.MAKEFUN_INPUT_DIR||'/input';o=process.env.MAKEFUN_OUTPUT_DIR||'/output';
p=i+"/"+d(i)[0];m(o,{recursive:!0});w(o+"/"+p.slice(p.lastIndexOf("/")+1,-3)+".out",r(p,"utf8").split("\n").map(s=>s.replace(/([\s\S])([\s\S])/gu,"$2$1")).join("\n"))
