const courses = [
  {id:1,cat:'ai',title:'هوش مصنوعی برای همه',desc:'از مفاهیم پایه تا ساخت اولین ابزار هوشمند خودت.',meta:'۶ ساعت · ۱۲ درس',price:'۴۹۰ هزار تومان',icon:'✦',cover:'cover-purple'},
  {id:2,cat:'design',title:'طراحی محصول از صفر',desc:'یک محصول دوست‌داشتنی را از ایده تا نمونه اولیه طراحی کن.',meta:'۸ ساعت · ۱۸ درس',price:'۶۹۰ هزار تومان',icon:'◈',cover:'cover-mint'},
  {id:3,cat:'business',title:'شروع کسب‌وکار آنلاین',desc:'مسیر عملی ساخت، اعتبارسنجی و رشد کسب‌وکار دیجیتال.',meta:'۵ ساعت · ۱۰ درس',price:'۳۹۰ هزار تومان',icon:'↗',cover:'cover-peach'},
  {id:4,cat:'ai',title:'مهندسی پرامپت کاربردی',desc:'با پرامپت‌های دقیق، خروجی‌های بهتر و سریع‌تر بگیر.',meta:'۴ ساعت · ۹ درس',price:'۳۲۰ هزار تومان',icon:'⌁',cover:'cover-purple'},
  {id:5,cat:'design',title:'مبانی تجربه کاربری',desc:'نیاز کاربر را کشف کن و تجربه‌ای ساده و به‌یادماندنی بساز.',meta:'۷ ساعت · ۱۵ درس',price:'۵۹۰ هزار تومان',icon:'○',cover:'cover-mint'},
  {id:6,cat:'business',title:'برند شخصی حرفه‌ای',desc:'داستان خودت را پیدا کن و آن را درست به جهان معرفی کن.',meta:'۳ ساعت · ۷ درس',price:'۲۹۰ هزار تومان',icon:'✧',cover:'cover-peach'}
];
const faDigits = n => String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
const grid = document.querySelector('#courseGrid');
const cartCount = document.querySelector('#cartCount');
let cart = 0;
function renderCourses(filter='all'){ grid.innerHTML = courses.filter(c=>filter==='all'||c.cat===filter).map(c=>`<article class="course-card"><div class="course-cover ${c.cover}"><strong>${c.icon}</strong><small>${c.cat==='ai'?'هوش مصنوعی':c.cat==='design'?'طراحی':'کسب‌وکار'}</small></div><div class="course-body"><h3>${c.title}</h3><p>${c.desc}</p><div class="course-meta"><span>${c.meta}</span><span class="course-price">${c.price}</span></div><div class="course-actions"><button class="small-btn" data-detail="${c.id}">جزئیات</button><button class="small-btn primary" data-add="${c.id}">افزودن به سبد</button></div></div></article>`).join(''); }
renderCourses();
document.querySelector('#filters').addEventListener('click', e=>{const b=e.target.closest('.filter');if(!b)return;document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');renderCourses(b.dataset.filter)});
grid.addEventListener('click', e=>{const add=e.target.closest('[data-add]');if(add){cart++;cartCount.textContent=faDigits(cart);add.textContent='اضافه شد ✓';setTimeout(()=>add.textContent='افزودن به سبد',1200)}const detail=e.target.closest('[data-detail]');if(detail)showDetails(courses.find(c=>c.id==detail.dataset.detail));});
const backdrop=document.querySelector('#modalBackdrop');
function showDetails(c){document.querySelector('#modalContent').innerHTML=`<span class="eyebrow">دوره هوش‌یار</span><h3>${c.title}</h3><p>${c.desc} در این دوره با تمرین‌های واقعی و بازخورد مرحله‌به‌مرحله، مهارتت را به سطح بعد می‌بری.</p><strong>${c.price}</strong><br><button class="btn btn-primary" data-modal-add="${c.id}">افزودن به سبد خرید</button>`;backdrop.hidden=false;}
document.querySelector('#modalClose').onclick=()=>backdrop.hidden=true;backdrop.addEventListener('click',e=>{if(e.target===backdrop)backdrop.hidden=true});backdrop.addEventListener('click',e=>{if(e.target.matches('[data-modal-add]')){cart++;cartCount.textContent=faDigits(cart);e.target.textContent='به سبد اضافه شد ✓'}});
document.querySelector('#generateBtn').addEventListener('click',()=>{const input=document.querySelector('#promptInput').value.trim();const out=document.querySelector('#demoOutput');out.hidden=false;out.innerHTML=input?`<strong>پیشنهاد هوش‌یار برای تو:</strong><br>این ایده را به سه گام کوچک تقسیم کن: ۱) هدف و سطح فعلی‌ات را مشخص کن، ۲) روزانه ۳۰ دقیقه تمرین کن، ۳) هر هفته یک خروجی واقعی منتشر کن. موضوع تو: «${input}»`:'اول یک سؤال یا ایده بنویس تا با هم مسیرش را پیدا کنیم.'});
document.querySelector('#contactForm').addEventListener('submit',e=>{e.preventDefault();document.querySelector('#formMessage').textContent='ایمیل شما با موفقیت ثبت شد؛ به‌زودی خبرهای خوب می‌رسد ✦';e.target.reset()});
const toggle=document.querySelector('#menuToggle'),nav=document.querySelector('#mainNav');toggle.addEventListener('click',()=>{nav.classList.toggle('open');toggle.setAttribute('aria-expanded',nav.classList.contains('open'))});nav.addEventListener('click',e=>{if(e.target.tagName==='A')nav.classList.remove('open')});
document.querySelector('#cartButton').addEventListener('click',()=>{alert(cart?`در سبد خرید شما ${faDigits(cart)} دوره قرار دارد.`:'سبد خرید شما خالی است.')});
