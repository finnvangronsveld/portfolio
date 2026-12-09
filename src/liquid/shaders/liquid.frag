#version 300 es
// Het wezen: metaballs + één afgeronde rechthoek als SDF, belicht als een druppel.
// Alle posities in CSS-pixels, y naar beneden.
precision highp float;

#define NP 24
#define NPHOTO 6

uniform vec2 uRes;
uniform float uScale;
uniform vec3 uP[NP];          // x, y, straal
uniform vec4 uRect;           // cx, cy, halve breedte, halve hoogte
uniform vec2 uRectRR;         // hoekstraal, rotatie (rad)
uniform vec3 uFlood;          // cx, cy, straal
uniform vec4 uRipple;         // x, y, sterkte, fase
uniform int uPhotoN;
uniform vec4 uPhotoRect[NPHOTO];
uniform vec2 uPhotoRR[NPHOTO];
uniform vec4 uPhotoUV[NPHOTO]; // offset.xy, schaal.zw in de atlas
uniform sampler2D uAtlas;
uniform vec3 uInk;
uniform vec3 uBody;
uniform vec4 uMat;            // tint, dekking, breking (px), metaal

out vec4 o;

float sdBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 rot(vec2 p, float a) {
  float c = cos(a), s = sin(a);
  return vec2(c * p.x + s * p.y, -s * p.x + c * p.y);
}

float field(vec2 p) {
  const float k = 9.0;
  float s = 0.0;
  for (int i = 0; i < NP; i++) {
    vec3 c = uP[i];
    if (c.z > 0.5) s += exp(-(length(p - c.xy) - c.z) / k);
  }
  if (uRect.z > 1.0 && uRect.w > 1.0) {
    float r = min(uRectRR.x, min(uRect.z, uRect.w));
    float d = sdBox(rot(p - uRect.xy, uRectRR.y), uRect.zw, r);
    s += exp(-max(d, -600.0) / k);
  }
  float d = -k * log(max(s, 1e-20));
  if (uFlood.z > 1.0) {
    float f = length(p - uFlood.xy) - uFlood.z;
    float h = clamp(0.5 + 0.5 * (d - f) / 40.0, 0.0, 1.0);
    d = mix(d, f, h) - 40.0 * h * (1.0 - h);
  }
  return d;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y * uScale - gl_FragCoord.y) / uScale;

  float d = field(p);
  vec2 g = vec2(field(p + vec2(1.0, 0.0)) - d, field(p + vec2(0.0, 1.0)) - d);
  float gl = length(g);
  g = gl > 1e-4 ? g / gl : vec2(0.0);

  float inside = smoothstep(0.8, -0.8, d);
  float dS = field(p - vec2(4.0, 7.0));
  float shadow = (1.0 - inside) * 0.2 * smoothstep(12.0, -6.0, dS);

  // hoogteprofiel: steil aan de rand, vlak in het midden
  float t = clamp(-d / 16.0, 0.0, 1.0);
  float edge = 1.0 - t;
  vec2 nxy = g * edge * edge;

  // rimpels rond de aanwijzer
  vec2 rv = p - uRipple.xy;
  float rl = length(rv);
  nxy += (rl > 0.001 ? rv / rl : vec2(0.0)) * sin(rl * 0.11 - uRipple.w) * exp(-rl / 90.0) * uRipple.z;

  vec3 n = normalize(vec3(nxy, 0.6));
  vec3 L = normalize(vec3(-0.55, -0.7, 0.55));
  float spec = pow(max(dot(reflect(-L, n), vec3(0.0, 0.0, 1.0)), 0.0), 40.0);
  float lit = dot(nxy, L.xy);

  // foto's achter het water, gebroken door de normaal
  vec3 col = vec3(0.0);
  float a = 0.0;
  vec2 pr = p - nxy * uMat.z;
  for (int i = 0; i < NPHOTO; i++) {
    if (i >= uPhotoN) break;
    vec4 R = uPhotoRect[i];
    vec2 q = rot(pr - R.xy, uPhotoRR[i].y);
    float m = smoothstep(0.5, -0.5, sdBox(q, R.zw, uPhotoRR[i].x));
    if (m > 0.0) {
      vec2 uv = clamp(q / R.zw * 0.5 + 0.5, 0.002, 0.998);
      vec3 tex = texture(uAtlas, uPhotoUV[i].xy + uv * uPhotoUV[i].zw).rgb;
      col = mix(col, tex, m);
      a = mix(a, 1.0, m);
    }
  }

  // lichte tint van de stof
  col = col * (1.0 - uMat.x) + uBody * uMat.x;
  a = a * (1.0 - uMat.x) + uMat.x;

  // dekkende stoffen: inkt, kwik, en de vloed
  vec3 body = uBody * (0.8 - 0.35 * n.y);
  float env = smoothstep(-0.55, 0.55, -n.y + 0.25 * sin(n.x * 7.0 + n.y * 3.0));
  body = mix(body, mix(uInk, vec3(1.0), env), uMat.w);
  col = mix(col, body, uMat.y);
  a = mix(a, 1.0, uMat.y);

  // donkere kant naar het licht, gloed aan de overkant, glanspunt
  float aD = clamp(0.34 * max(lit, 0.0) + 0.1 * edge * edge * edge, 0.0, 1.0) * (1.0 - 0.6 * uMat.y);
  float aW = clamp(spec * 0.95 + 0.5 * max(-lit, 0.0) * edge, 0.0, 1.0);
  col = col * (1.0 - aD) + uInk * aD;
  a = a * (1.0 - aD) + aD;
  col = col * (1.0 - aW) + vec3(aW);
  a = a * (1.0 - aW) + aW;

  col *= inside;
  a *= inside;
  o = vec4(col + uInk * shadow * (1.0 - a), a + shadow * (1.0 - a));
}
