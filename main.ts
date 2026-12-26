const{readdirSync:ls,readFileSync:rd,writeFileSync:wr,mkdirSync:mk}=require("node:fs")
const inp=process.env.MAKEFUN_INPUT_DIR||"/input",out=process.env.MAKEFUN_OUTPUT_DIR||"/output",file=inp+"/"+ls(inp).find(f=>f.endsWith(".in"))
mk(out,{recursive:!0})
const target=out+"/"+file.slice(file.lastIndexOf("/")+1,-3)+".out"
wr(target,rd(file,"utf8").split("\n").map(l=>l.replace(/([\s\S])([\s\S])/gu,"$2$1")).join("\n"))
