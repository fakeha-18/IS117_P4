// DEVELOPER: Fakeha Irfan, IS117-001, Fall 2026
const photos = {"portrait": ["1534528741775-53994a69da69", "Natural-light portrait"], "family": ["1511895426328-dc8714191300", "Family outdoors"], "graduation": ["1523050854058-8df90110c9f1", "Graduation celebration"], "wedding": ["1519741497674-611481863552", "Wedding celebration"], "event": ["1511795409834-ef04bbd61622", "Event table setting"], "flowers": ["1523438885200-e635ba2c371e", "Wedding flowers and details"], "camera": ["1516035069371-29a1b244cc32", "Camera and photography equipment"], "couple": ["1511285560929-80b456fea0bc", "Couple celebrating"], "birthday": ["1464366400600-7168b8af9bc3", "Celebration decor"], "bride": ["1684170553808-773efc636766", "Outdoor bridal portrait"], "lifestyle": ["1529139574466-a303027c1d8b", "Lifestyle portrait"], "details": ["1519225421980-715cb0215aed", "Wedding reception details"]};
const form = document.getElementById('contactForm');
if (form) form.addEventListener('submit', function(event) { event.preventDefault(); document.getElementById('formStatus').textContent = 'Thank you! This demo form is complete. No message has been sent.'; });
const more = document.getElementById('loadMore');
if (more) more.addEventListener('click', () => { document.querySelectorAll('.extra-photo').forEach(el => el.classList.remove('d-none')); more.hidden = true; });
const slides = document.getElementById('detailSlides');
if (slides) {
 const params = new URLSearchParams(location.search); const from = params.get('from') === 'events' ? 'events' : 'portraits';
 const list = from === 'events' ? ['wedding','event','flowers','birthday','details','couple','bride','graduation'] : ['portrait','family','graduation','bride','lifestyle','couple','camera','flowers'];
 const selected = list.includes(params.get('photo')) ? params.get('photo') : list[0];
 const keys = [selected,...list.filter(k => k !== selected)];
 function makeImage(k, cls) { const im = document.createElement('img'); im.className=cls; im.alt=photos[k][1]+' (sample image)'; im.onerror=()=>{im.onerror=null;im.src='Images/'+k+'.svg';}; im.src='https://images.unsplash.com/photo-'+photos[k][0]+'?auto=format&fit=crop&w=1200&q=80'; return im; }
 slides.replaceChildren(); const thumbs=document.getElementById('thumbs');
 keys.forEach((k,i)=>{const item=document.createElement('div');item.className='carousel-item'+(i===0?' active':'');item.append(makeImage(k,'detail-photo'));slides.append(item);if(i<4){const col=document.createElement('div');col.className='col-3';const b=document.createElement('button');b.className='btn p-0 w-100';b.type='button';b.setAttribute('aria-label','View '+photos[k][1]);b.setAttribute('data-bs-target','#detailCarousel');b.setAttribute('data-bs-slide-to',i);b.append(makeImage(k,'thumb-img'));col.append(b);thumbs.append(col);}});
 function update(i){document.querySelector('h1').textContent=photos[keys[i]][1];document.getElementById('imageSource').href='https://images.unsplash.com/photo-'+photos[keys[i]][0];}
 update(0); document.getElementById('detailCarousel').addEventListener('slid.bs.carousel',e=>update(e.to));document.getElementById('detailCategory').textContent=from==='events'?'Events':'Portraits';document.getElementById('backGallery').href=from+'.html';document.querySelectorAll('.gallery-tabs a').forEach(a=>a.classList.toggle('selected',a.getAttribute('href')===from+'.html'));
}
