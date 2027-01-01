/* Rapier 3D compat 0.17.3, Apache-2.0. Fixed-step SI simulation. */
class Flight {
  constructor(speed,slope,x,y){
    const R=RAPIER,V=THREE.Vector3
    const w=this.world=new R.World({x:0,y:-9.81,z:0})
    this.dt=w.timestep=1/180
    w.maxCcdSubsteps=4
    w.numSolverIterations=8
    const body=(x,y,z)=>w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(x,y,z).setCcdEnabled(true).setAngularDamping(.85).setLinearDamping(.12))
    const add=(b,d,m)=>w.createCollider(d.setMass(m).setFriction(.58).setRestitution(.12),b)
    const cube=(a,b,c,x,y,z)=>R.ColliderDesc.cuboid(a,b,c).setTranslation(x,y,z)
    const hull=(points,thick)=>R.ColliderDesc.convexHull(new Float32Array(points.flatMap(([x,y])=>[x,y,thick,x,y,-thick])))
    this.floor=w.createCollider(cube(30,.1,30,0,-.1,0).setFriction(.69))
    w.createCollider(cube(30,2,.06,0,2,-4))
    const stand=this.stand=body(0,.002,0)
    add(stand,cube(.22,.27,.22,0,.32,0),.46)
    for(let h of [.032,.607])add(stand,cube(.24,.03,.24,0,h,0),.095)
    const bird=this.bird=body(0,.641,0)
    add(bird,cube(.065,.014,.07,0,.014,0),.027)
    add(bird,cube(.02,.175,.034,0,.175,0),.006)
    for(let d of [-1,1]){
      add(bird,hull([[0,0],[d*.23,.08],[d*.31,.29],[d*.16,.36],[0,.25]],.025),.006)
      add(bird,R.ColliderDesc.ball(.033).setTranslation(d*.29,.035,0),.002)
    }
    const fan=this.fan=body(0,.98,3.72),outline=[[0,0]]
    for(let i=0;i<=18;i++){let a=i*.12-1.08;outline.push([.77*Math.sin(a),.77*Math.cos(a)])}
    add(fan,hull(outline,.012),.078)
    add(fan,R.ColliderDesc.ball(.029),.009)
    const q=new THREE.Quaternion().setFromAxisAngle(new V(1,0,0),-1.52+.13*(y-.39))
    fan.setRotation(q,true)
    fan.setAngularDamping(.38)
    const dir=Math.atan(slope),v=Math.min(12,2.3+4.45*Math.sqrt(speed))
    const impulse=new V(Math.sin(dir)*v,1.66+.24*(v-6.5),-Math.cos(dir)*v).multiplyScalar(fan.mass())
    // Grip transmits part of the thrust off centre; the palm supports the rest.
    const center=new V().copy(fan.worldCom()),point=new V(x,y,0).applyQuaternion(q).add(fan.translation())
    const push=impulse.clone();push.y=0
    fan.applyImpulseAtPoint(push.clone().multiplyScalar(.72),center.clone().lerp(point,.7),true)
    fan.applyImpulse(impulse.addScaledVector(push,-.72),true)
    this.elapsed=this.quiet=this.turn=this.bend=0
    this.flipped=false;this.firstX=fan.linvel().x
    this.hitX=null;this.hitStand=false;this.flying=true
  }
  touching(a,b){
    let hit=false
    for(let i=0;i<a.numColliders();i++)this.world.contactPairsWith(a.collider(i),other=>{
      if(b.numColliders&&other.parent()?.handle!==b.handle)return
      if(!b.numColliders&&other.handle!==b.handle)return
      this.world.contactPair(a.collider(i),other,m=>{
        for(let j=0;j<m.numContacts();j++)if(m.contactDist(j)<.004)hit=true
      })
    })
    return hit
  }
  step(){
    const {world:w,fan:f,bird:b,stand:s,dt}=this,V=THREE.Vector3
    const vel=new V().copy(f.linvel()),omega=new V().copy(f.angvel())
    const normal=new V(0,0,1).applyQuaternion(f.rotation())
    const spin=omega.dot(normal),air=vel.dot(normal)
    if(this.flying){
      // Quadratic drag, pressure normal to the paper, and spin-induced side force.
      const acc=vel.clone().multiplyScalar(-.048*vel.length())
      acc.addScaledVector(normal,-.37*air*vel.length())
      acc.addScaledVector(new V().crossVectors(vel,normal),.064*spin)
      f.applyImpulse(acc.multiplyScalar(dt*f.mass()),true)
      // Fast flow under the leading edge moves the pressure centre ahead of the mass centre.
      const forward=new V(0,1,0).applyQuaternion(f.rotation())
      const flow=Math.max(0,vel.dot(forward))
      const excess=Math.max(0,flow*flow-7.85*7.85)
      if(excess>0&&normal.y>0){
        const lift=normal.clone().multiplyScalar(.78*excess*normal.y*dt*f.mass())
        const rim=new V().copy(f.worldCom()).addScaledVector(forward,.29)
        f.applyImpulseAtPoint(lift,rim,true)
      }
      if(normal.y<-.55)this.flipped=true
      this.turn+=Math.abs(spin)*dt/(2*Math.PI)
      this.bend=Math.max(this.bend,Math.abs(f.worldCom().x-this.firstX*this.elapsed))
    }
    w.step();this.elapsed+=dt
    if(this.touching(f,s))this.hitStand=true
    if(this.hitX===null&&this.touching(f,b))this.hitX=f.worldCom().x-b.worldCom().x
    if(this.flying&&(this.hitStand||this.hitX!==null||this.touching(f,this.floor)))this.flying=false
    // Dissipate residual rocking at the supports, without snapping to a pose.
    if(!this.flying){
      this.contactTime??=this.elapsed
      const age=this.elapsed-this.contactTime
      if(age>.85){
        const loss=Math.min(14,(age-.85)*7)
        for(const o of [f,b,s]){
          o.setAngularDamping(.85+loss)
          o.setLinearDamping(.12+loss*.32)
        }
      }
    }
    const slow=[f,b,s].every(o=>o.isSleeping()||(new V().copy(o.linvel()).length()<.065&&new V().copy(o.angvel()).length()<.36))
    this.quiet=slow?this.quiet+dt:0
    // Small residual solver impulses need not delay a stationary arrangement.
    const bodies=[f,b,s]
    if(!this.rest||bodies.some((o,i)=>this.rest[i].pos.distanceTo(o.translation())>.006||this.rest[i].rot.angleTo(o.rotation())>.035)){
      this.rest=bodies.map(o=>({pos:new V().copy(o.translation()),rot:new THREE.Quaternion().copy(o.rotation())}))
      this.restSince=this.elapsed
    }
    return this.elapsed>=6||this.quiet>.28||this.elapsed-this.restSince>.42
  }
  score(){
    const {fan:f,bird:b,stand:s,floor:g}=this
    const upright=o=>new THREE.Vector3(0,1,0).applyQuaternion(o.rotation()).y>.88
    const fs=this.touching(f,s),fb=this.touching(f,b),fg=this.touching(f,g)
    if(b.worldCom().y>.54&&this.touching(b,s)&&upright(s))return this.hitStand?-5:0
    const up=upright(b)&&this.touching(b,g)
    if(fs&&upright(s)&&!fg&&f.worldCom().y>.28)return up?(fb?50:35):30
    if(fs&&upright(s)&&fg&&f.worldCom().y>.11)return up?(fb?40:25):12
    if(up)return 10
    if(fb){
      if(!this.touching(b,g))return 8
      if(f.worldCom().y>b.worldCom().y+.015)return 5
      return 3
    }
    return 1
  }
}
