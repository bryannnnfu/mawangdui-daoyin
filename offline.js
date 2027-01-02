// Only in the public web version. It keeps the page on the phone, so it opens without internet, also from the Home Screen.
// web.py fills in the list of files and a mark of their content. With a new mark the browser fetches the new version, and it shows at the next start.
// The page starts this only when the figure is there. What the page has already loaded is not sent a second time. On a bad line everything that arrived stays, and the next visit goes on from there.
const box='daoyin-2fe0d785f4', files=["./","app.webmanifest","bg-scroll.jpg","h01.jpg","h02.jpg","h03.jpg","h04.jpg","h05.jpg","h06.jpg","h07.jpg","h08.jpg","h09.jpg","h10.jpg","h11.jpg","h12.jpg","h13.jpg","h14.jpg","h18.jpg","head_3q.webp","head_back.webp","head_back3q.webp","head_front.webp","head_side.webp","icon-180.png","leg.webp","m01.jpg","m02.jpg","m03.jpg","m05.jpg","m06.jpg","m07.jpg","m08a.jpg","m08b.jpg","m09.jpg","m09b.jpg","m10.jpg","m11.jpg","m12.jpg","sh_back_open.webp","sh_cup_palm.webp","sh_hook_back.webp","sh_hook_side.webp","sh_palm_open.webp","sh_seated_palm.webp","sh_seated_side.webp","sh_side_edge.webp","shoe_front.webp","shoe_side.webp","sleeve.webp","torso_back.webp","torso_front.webp","torso_side.webp","voice-01.bin","voice-02.bin","voice-03.bin","voice-04.bin","voice-05.bin","voice-06.bin","voice-07.bin","voice-08.bin","voice-09.bin","voice-10.bin","voice-11.bin","voice-12.bin","voice-13.bin"];
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const store=await caches.open(box),left=[];
  for(const file of files) if(!await store.match(file)) left.push(file);
  await Promise.all([1,2,3,4].map(async()=>{
    while(left.length){
      const file=left.shift(),answer=await fetch(new Request(file,{cache:'no-cache'}));
      if(!answer.ok) throw Error(file+' is missing');
      await store.put(file,answer);
    }
  }));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(names=>Promise.all(names.filter(name=>name.startsWith('daoyin-') && name!==box).map(name=>caches.delete(name)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET' || !event.request.url.startsWith(self.registration.scope)) return;
  event.respondWith(caches.open(box).then(store=>store.match(event.request.mode==='navigate'?'./':event.request,{ignoreSearch:true})).then(kept=>kept || fetch(event.request)));
});
