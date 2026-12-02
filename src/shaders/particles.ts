export const particleVertex = `
uniform float uTime;
uniform vec2 uPointer;
attribute float aSize;
varying float vGlow;
void main(){
  vec3 p = position;
  p.x += sin(uTime * 0.17 + p.y * 1.5) * 0.12;
  p.y += cos(uTime * 0.2 + p.x) * 0.12;
  float attraction = exp(-length(p.xy - uPointer * 3.0));
  p.xy += uPointer * attraction * 0.3;
  vec4 mv = modelViewMatrix * vec4(p,1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aSize * (12.0 / -mv.z);
  vGlow = 0.35 + 0.35 * sin(uTime + position.x * 4.0);
}`;
export const particleFragment = `
varying float vGlow;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float alpha = smoothstep(0.5,0.04,d) * vGlow;
  gl_FragColor = vec4(1.0,0.76,0.17,alpha);
}`;
