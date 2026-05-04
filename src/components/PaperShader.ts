import * as THREE from 'three';

export const PaperShader = {
  uniforms: {
    uMap: { value: null },
    uPeel: { value: 0.0 }, // 0 = flat, 1 = fully torn off and fallen
    uTime: { value: 0.0 }
  },
  vertexShader: `
    varying vec2 vUv;
    uniform float uPeel;
    
    void main() {
      vUv = uv;
      vec3 pos = position;
      
      // uPeel goes from 0.0 to 1.0. 
      // We want the paper to bend forward and down from the top.
      const float PI = 3.14159265359;
      
      // pos.y goes from -1.5 to 1.5 (if height is 3.0)
      // Map it from 0 to 1 where 0 is bottom, 1 is top
      float h = (pos.y + 1.5) / 3.0; 
      
      if (uPeel > 0.0) {
        // Bend factor depends on uPeel and h  
        // We curl it downwards. 
        // As peel increases, the curling point moves down.
        // Let's create a curve.
        
        float tearProgress = uPeel; // 0 to 1
        
        // This math bends the top half forward, making a nice smooth U shape that falls down.
        // A simple way:
        float bendStart = 1.0 - tearProgress * 1.5; // Top moves down
        
        if (h > bendStart) {
          float dist = h - bendStart;
          float angle = dist * PI * 2.0; // Curl tightness
          
          float r = 0.5; // Radius of curl
          
          pos.y = bendStart * 3.0 - 1.5 + sin(angle) * r;
          pos.z += (1.0 - cos(angle)) * r;
          
          // Also apply some x distortion (curling inward slightly) to make it feel organic
          pos.x += pos.x * pos.z * 0.1;
        }

        // As it tears completely off (uPeel > 0.6), add a gravity fall
        if (uPeel > 0.5) {
           float fall = (uPeel - 0.5) * 5.0;
           pos.y -= fall * fall; 
           pos.z += fall * 0.2;
           // Rotate slightly as it falls
           float rot = fall;
           float s = sin(rot);
           float c = cos(rot);
           float dy = pos.y;
           float dz = pos.z;
           pos.y = dy * c - dz * s;
           pos.z = dy * s + dz * c;
        }
      }
      
      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `,
  fragmentShader: `
    varying vec2 vUv;
    uniform sampler2D uMap;
    
    void main() {
      vec4 texColor = texture2D(uMap, vUv);
      if (texColor.a < 0.1) discard; // Just in case
      
      gl_FragColor = texColor;
      
      // Simple diffuse lighting based on UV for a fake standard material if needed
      // but since we are doing custom shader, we'd need to compute normals.
      // Easiest is to use MeshStandardMaterial's onBeforeCompile instead.
    }
  `
};

export const paperMaterialOnBeforeCompile = (shader) => {
  shader.uniforms.uPeel = { value: 0 };
  
  shader.vertexShader = shader.vertexShader.replace(
    '#include <common>',
    `
    #include <common>
    uniform float uPeel;
    `
  );

  shader.vertexShader = shader.vertexShader.replace(
    '#include <begin_vertex>',
    `
    vec3 transformed = vec3( position );
    
    // The sheet height is roughly 3.0, Y goes from -1.5 to 1.5
    float yNormalized = (position.y + 1.5) / 3.0; // 0 to 1
    
    if (uPeel > 0.0) {
      float tearProgress = uPeel;
      
      // Bend curve
      // The curve active region starts from top and moves down
      float curlPoint = 1.0 - tearProgress * 1.8;
      
      if (yNormalized > curlPoint) {
         float dist = yNormalized - curlPoint;
         float angle = dist * 3.14159 * 1.5; // Amount of curl wrap
         float radius = 0.6; // Curl radius
         
         transformed.y = -1.5 + curlPoint * 3.0 + sin(angle) * radius;
         transformed.z += radius - cos(angle) * radius;
         
         // To make it look like paper tearing, we can add a slight skew or flap opening
      }
      
      // Add global fall once almost peeled
      if (uPeel > 0.3) {
         float fall = (uPeel - 0.3) * 6.0;
         transformed.y -= fall * fall * 0.4;
         transformed.z += fall * 0.2;
      }
    }
    `
  );
  
  // NOTE: In a true physical simulation we must also rotate the normals!
  shader.vertexShader = shader.vertexShader.replace(
    '#include <beginnormal_vertex>',
    `
    vec3 objectNormal = vec3( normal );
    
    if (uPeel > 0.0) {
        float yNormalized = (position.y + 1.5) / 3.0;
        float curlPoint = 1.0 - uPeel * 1.8;
        if (yNormalized > curlPoint) {
            float dist = yNormalized - curlPoint;
            float angle = dist * 3.14159 * 1.5;
            
            // Recompute normal based on the cylinder rotation
            // The surface normal rotates around the X axis by angle
            float s = sin(angle);
            float c = cos(angle);
            
            vec3 n = objectNormal;
            objectNormal.y = n.y * c - n.z * s;
            objectNormal.z = n.y * s + n.z * c;
        }
    }
    `
  );
};
