// Only in the public web version. It keeps the page on the phone, so it opens without internet, also from the Home Screen.
// web.py fills in the list of files and a mark of their content. With a new mark the browser fetches the new version, and it shows at the next start.
const box='daoyin-3413ec4a1e', files=["./","app.webmanifest","bg-scroll.jpg","h01.jpg","h02.jpg","h03.jpg","h04.jpg","h05.jpg","h06.jpg","h07.jpg","h08.jpg","h09.jpg","h10.jpg","h11.jpg","h12.jpg","h13.jpg","h14.jpg","h18.jpg","head_3q.png","head_back.png","head_back3q.png","head_front.png","head_side.png","icon-180.png","icon-512.png","leg.png","m01.jpg","m02.jpg","m03.jpg","m05.jpg","m06.jpg","m07.jpg","m08a.jpg","m08b.jpg","m09.jpg","m09b.jpg","m10.jpg","m11.jpg","m12.jpg","sh_back_open.png","sh_cup_palm.png","sh_hook_back.png","sh_hook_side.png","sh_palm_open.png","sh_seated_palm.png","sh_seated_side.png","sh_side_edge.png","shoe_front.png","shoe_side.png","sleeve.png","torso_back.png","torso_front.png","torso_side.png"];
self.addEventListener('install',event=>event.waitUntil(caches.open(box).then(store=>store.addAll(files.map(file=>new Request(file,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(names=>Promise.all(names.filter(name=>name.startsWith('daoyin-') && name!==box).map(name=>caches.delete(name)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET' || !event.request.url.startsWith(self.registration.scope)) return;
  event.respondWith(caches.open(box).then(store=>store.match(event.request.mode==='navigate'?'./':event.request,{ignoreSearch:true})).then(kept=>kept || fetch(event.request)));
});
