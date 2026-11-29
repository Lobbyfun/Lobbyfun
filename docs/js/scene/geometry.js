// Construcción de objetos, partículas e iluminación; independiente del DOM.
export function createBlueCore(T, scene) {
  const core=new T.Group();scene.add(core);
  const geom=new T.IcosahedronGeometry(1.52,3);
  const globe=new T.Mesh(geom,new T.MeshPhysicalMaterial({color:0x115be8,metalness:.65,roughness:.23,transparent:true,opacity:.35,depthWrite:false}));core.add(globe);
  core.add(new T.LineSegments(new T.WireframeGeometry(new T.IcosahedronGeometry(1.54,2)),new T.LineBasicMaterial({color:0x64b7ff,transparent:true,opacity:.52})));
  const center=new T.Mesh(new T.IcosahedronGeometry(.69,1),new T.MeshStandardMaterial({color:0x1465ff,emissive:0x0c39b0,emissiveIntensity:.65,metalness:.6,roughness:.24}));core.add(center);
  const nucleus=new T.LineSegments(new T.WireframeGeometry(new T.IcosahedronGeometry(.73,1)),new T.LineBasicMaterial({color:0xb3e9ff,transparent:true,opacity:.82}));core.add(nucleus);
  const orbital=new T.Group();scene.add(orbital);
  for(let i=0;i<3;i++){const ring=new T.Mesh(new T.TorusGeometry(1.93+i*.18,.009,8,128),new T.MeshBasicMaterial({color:i===1?0x69daff:0x2868eb,transparent:true,opacity:.8}));ring.rotation.set(.8+i*.65,.7-i*.8,.3+i*.5);orbital.add(ring);}
  const points=[], count=750;
  for(let i=0;i<count;i++){const a=i*2.39996323,z=1-2*(i+.5)/count,r=Math.sqrt(1-z*z),d=1.78+.08*Math.sin(i*1.75);points.push(r*Math.cos(a)*d,z*d,r*Math.sin(a)*d);}
  const pg=new T.BufferGeometry();pg.setAttribute('position',new T.Float32BufferAttribute(points,3));const particles=new T.Points(pg,new T.PointsMaterial({size:.025,color:0x9cdeff,transparent:true,opacity:.85}));core.add(particles);
  scene.add(new T.AmbientLight(0x789bff,2));const key=new T.PointLight(0x86caff,30);key.position.set(3,4,4);scene.add(key);const rim=new T.PointLight(0x165dff,25);rim.position.set(-3,-1,-3);scene.add(rim);
  return { core, center, orbital };
}
