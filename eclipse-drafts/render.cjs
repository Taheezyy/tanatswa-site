// node render.cjs <mode 0-3> <out.png> [width height scale]: draws one eclipse draft on the local home page
const {chromium}=require('playwright');const fs=require('fs');const [,,mode,out,w=1440,h=900,k=1]=process.argv;
(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage({viewport:{width:+w,height:+h},deviceScaleFactor:+k});p.on('pageerror',e=>console.log(e.message));
await p.goto('http://localhost:8099/index.html');await p.waitForTimeout(2500);
console.log(mode,await p.evaluate(([src,mode])=>{const c=document.querySelector('.hero__gpu'),q=devicePixelRatio,a=c.getBoundingClientRect(),d=document.querySelector('.disc').getBoundingClientRect();
c.width=a.width*q;c.height=a.height*q;const g=c.getContext('webgl2',{preserveDrawingBuffer:true}),P=g.createProgram();
for(const [t,s] of [[g.VERTEX_SHADER,'#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0,1);}'],[g.FRAGMENT_SHADER,src]]){const s1=g.createShader(t);g.shaderSource(s1,s);g.compileShader(s1);if(!g.getShaderParameter(s1,g.COMPILE_STATUS))return g.getShaderInfoLog(s1);g.attachShader(P,s1)}
g.linkProgram(P);g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
const U=n=>g.getUniformLocation(P,n);g.viewport(0,0,c.width,c.height);g.uniform2f(U('center'),(d.left+d.width/2-a.left)*q,(d.top+d.height/2-a.top)*q);g.uniform1f(U('R'),d.width/2*q);g.uniform1f(U('H'),c.height);g.uniform1i(U('mode'),+mode);
g.enable(g.SCISSOR_TEST);for(let y=0;y<c.height;y+=64){g.scissor(0,y,c.width,64);g.drawArrays(g.TRIANGLES,0,3);g.finish()}
c.style.transition='none';c.style.opacity=1;document.querySelector('.hero').classList.add('gpu-on');return 'ok'},[fs.readFileSync(__dirname+'/eclipse.frag','utf8'),mode]));
await p.waitForTimeout(900);await p.screenshot({path:out});await b.close()})()
