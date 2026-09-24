# گزارش جامع بررسی کد JavaScript پروژه

> **نوع بررسی:** Static Code Review / Line-by-Line Audit  
> **دامنه بررسی:** خطاهای اجرایی، منطق برنامه، DOM، API/Network، امنیت، دسترس‌پذیری، Performance، Maintainability، معماری و UX  
> **نکته:** کد ارسالی در متن پیام دارای چند کاراکتر قالب‌بندی مثل `*//` و لینک‌های Markdown داخل رشته URL بود. در این گزارش فرض شده هدف کد واقعی همان JavaScript معمولی با URLهای `http://127.0.0.1:8000/...` است. شماره خطوط بر اساس نسخه نرمال‌شده همین کد در پایین گزارش در نظر گرفته شده‌اند.

---

## 1. خلاصه اجرایی

### مشکلات بحرانی

| شدت | مشکل | محل |
|---|---|---|
| 🔴 Critical | `loadMoreButton` قبل از ساخته‌شدن پیدا می‌شود، بنابراین `getElementById("load-more")` مقدار `null` می‌دهد و دکمه Load More عملاً event listener نمی‌گیرد. | بخش Projects / Load More |
| 🔴 Critical | داخل `showProjects()` روی `loadMoreButton.style.display` کار می‌شود؛ وقتی مقدار `null` باشد، خطای `Cannot read properties of null` رخ می‌دهد. | `showProjects()` |
| 🔴 Critical | `footer.innerHTML = ...` بدون بررسی `null` انجام شده و اگر اسکریپت قبل از وجود footer اجرا شود، کل اجرای ماژول متوقف می‌شود. | بخش Footer |
| 🔴 Critical | داده‌های API مستقیماً با `innerHTML` وارد DOM می‌شوند؛ داده‌های متنی API می‌توانند مسیر XSS ایجاد کنند. | Cards و Projects |
| 🔴 Critical | دو بار به API پروژه‌ها درخواست ارسال می‌شود و دو منطق متفاوت برای render همان resource وجود دارد. | `getCards()` و `getProject()` |

### مشکلات مهم

- URL API در چندین محل hard-code شده است.
- URLهای API از `http` استفاده می‌کنند؛ در سایت HTTPS باعث Mixed Content می‌شود.
- state مربوط به صفحه‌بندی با دکمه‌ای که بعداً ساخته می‌شود هماهنگ نیست.
- ترتیب پروژه‌ها با `id`های ثابت `[1,2,3,4]` hard-code شده است.
- `data.results` بدون بررسی ساختار response استفاده می‌شود.
- `project.works.map(...)` بدون بررسی آرایه بودن `works` اجرا می‌شود.
- selectorهای DOM در چند مرحله و بدون قرارداد مشخص مدیریت شده‌اند.
- Site Settings دوبار fetch می‌شود.
- Social Links، Site Settings و Projects همگی منطق fetch/error handling جداگانه و تکراری دارند.
- وضعیت loading در UI تقریباً مدیریت نشده است.
- در صورت پاسخ خالی API، empty state مناسب وجود ندارد.
- image handling، fallback و loading تصاویر وجود ندارد.
- رویدادها، render و data-fetching در یک فایل و سطح global بیش از حد ادغام شده‌اند.
- `aboutButton` به `#` لینک شده و احتمالاً رفتار UX نامشخص دارد.
- نام‌گذاری مانند `getProject`, `loadMoreCentainer`, `FooterLogo`, `Address`, `PhoneNumber` با سبک نام‌گذاری یکدست هماهنگ نیست.
- استفاده از `console.log` در production مناسب نیست.
- تعداد درخواست‌های شبکه و coupling بین بخش‌های مختلف بیشتر از حد لازم است.

---

# 2. بررسی خط‌به‌خط

> برای قابل ردیابی بودن بررسی، خطوط به‌صورت «شماره تقریبی در نسخه نرمال‌شده» مشخص شده‌اند. در نسخه واقعی فایل شما ممکن است شماره خطوط کمی متفاوت باشد.

## خطوط 1 تا 12 — Header و Mobile Menu

### خط 1
```js
console.log("SCRIPT WORKING");
```

**وضعیت:** 🟡 قابل استفاده در Development

**مشکلات:**
- برای debug مناسب است، ولی نباید به شکل دائمی در production باقی بماند.
- این log در هر بار load شدن script اجرا می‌شود و noise ایجاد می‌کند.

**پیشنهاد:**
- حذف در production.
- در پروژه‌های بزرگ‌تر استفاده از logger کنترل‌شده یا debug flag.

---

### خطوط 3 تا 4
```js
import { createHeader, initHeaderMenu } from "./header.js";
```

**وضعیت:** 🟢 درست

**نکات:**
- import از فایل جدا کار خوبی است.
- بهتر است همه importها ابتدای فایل قرار بگیرند. در کد فعلی importهای دیگری پایین فایل آمده‌اند که از نظر اجرا لزوماً خطا نیستند، ولی از نظر structure نامناسب است.

---

### خطوط 6 تا 11
```js
document.addEventListener("DOMContentLoaded", async () => {
  const header = createHeader();
  document.body.prepend(header);
  initHeaderMenu();

  try {
    const response = await fetch(
      "http://127.0.0.1:8000/api/site-data/site-settings/",
    );
```

**وضعیت:** 🟡 از نظر اجرا وابسته به نحوه قرارگیری script

**نکات:**
- منتظر `DOMContentLoaded` ماندن برای header منطقی است.
- اگر `<script type="module">` باشد، moduleها معمولاً deferred هستند؛ در بسیاری از حالت‌ها دیگر به این event نیاز ندارید.
- اگر `createHeader()` مقدار null/undefined یا ساختار غیرقابل prepend بدهد، خطا رخ می‌دهد.
- API داخل handler header fetch می‌شود، در حالی که پایین فایل همان Site Settings دوباره fetch شده است.
- `127.0.0.1` فقط روی همان سیستم کاربر اشاره به localhost دارد؛ برای deployment اصلاً قابل اتکا نیست.

---

### خطوط 12 تا 23 — Site Settings برای Header

```js
if (!response.ok) {
  throw new Error("Error in API");
}

const data = await response.json();
console.log(data);

if (data.logo) {
  const logo = document.querySelector("#logo img");
  logo.src = data.logo;
}
```

**مشکلات:**

### 🔴 مشکل 1 — احتمال `null` بودن logo
اگر `data.logo` وجود داشته باشد ولی `#logo img` وجود نداشته باشد:

```js
logo.src = data.logo;
```

باعث خطا می‌شود:

```text
Cannot set properties of null
```

**راه‌حل:**
```js
const logo = document.querySelector("#logo img");
if (logo) {
  logo.src = data.logo;
}
```

---

### 🟡 مشکل 2 — نبود validation روی response

فرض شده response دقیقاً این شکل را دارد:

```js
{
  logo: "..."
}
```

اما هیچ بررسی‌ای برای:
- object بودن data
- string بودن logo
- معتبر بودن URL

وجود ندارد.

---

### 🟡 مشکل 3 — احتمال Mixed Content

در production اگر سایت روی:

```text
https://...
```

باشد و API روی:

```text
http://127.0.0.1:8000
```

قرار بگیرد، request یا اصلاً به backend درست نمی‌رسد یا توسط browser به دلیل Mixed Content مسدود می‌شود.

---

# 3. بخش اول Projects — `getCards()`

## خطوط تقریبی 25 تا 70

```js
const container = document.querySelector(".cards-container");
```

### 🔴 مشکل
Selector خارج از `DOMContentLoaded` اجرا شده است.

اگر script در `<head>` یا قبل از HTML مربوط به این container اجرا شود:

```js
container === null
```

و بعداً این خط:

```js
container.innerHTML = ...
```

باعث crash می‌شود.

### راه‌حل‌های مناسب

**راه‌حل 1:**
اجرای initialization بعد از DOM.

**راه‌حل 2:**
قرار دادن module script در انتهای `body`.

**راه‌حل 3:**
استفاده از یک `main()` واحد که بعد از آماده‌شدن DOM همه چیز را initialize کند.

---

## تابع `getCards()`

```js
async function getCards() {
  try {
    const res = await fetch(
      "http://127.0.0.1:8000/api/projects/",
    );
```

### 🔴 مشکل معماری
Endpoint یک بار دیگر در `getProject()` تکرار شده است.

نتیجه:
- duplicate code
- duplicate network request
- دو منبع مختلف برای projects
- احتمال اختلاف state
- نگهداری سخت‌تر

---

### 🔴 مشکل Performance
این endpoint دو بار در صفحه fetch می‌شود:

1. توسط `getCards()`
2. توسط `getProject()`

اگر response بزرگ باشد، هزینه:
- network
- parsing
- rendering
- backend load

دو برابر می‌شود.

---

### 🟡 مشکل environment
URL بهتر است در یک config تعریف شود:

```js
const API_BASE_URL = "http://127.0.0.1:8000/api";
```

یا ترجیحاً از environment استفاده شود.

---

## بررسی response

```js
const data = await res.json();
```

### مشکل
هیچ validation روی response وجود ندارد.

بعد مستقیماً:

```js
[...data.results]
```

استفاده شده است.

اگر:
- `results` وجود نداشته باشد
- null باشد
- object باشد
- backend ساختار response را تغییر داده باشد

برنامه crash می‌کند.

---

## sort

```js
const projects = [...data.results].sort((a, b) => {
  const order = [1, 2, 3, 4];
  return order.indexOf(a.id) - order.indexOf(b.id);
});
```

### 🔴 مشکل منطقی مهم
ترتیب پروژه‌ها به IDهای ثابت وابسته شده است.

یعنی:

```js
const order = [1, 2, 3, 4];
```

این موضوع شدیداً brittle است.

### مشکل اضافی
برای یک ID خارج از این لیست:

```js
order.indexOf(id)
```

برابر `-1` می‌شود.

پس ممکن است پروژه‌های خارج از `[1,2,3,4]` به ابتدای لیست منتقل شوند.

### مثال

اگر:

```js
ids = [1, 2, 5, 3]
```

برای id=5:

```js
indexOf(5) === -1
```

پس در sort رفتاری غیرمنتظره ایجاد می‌شود.

### راه‌حل
ترتیب باید از backend بیاید؛ مثلاً:

```js
project.order
```

یا ordering واقعی endpoint:

```text
/api/projects/?ordering=order
```

---

# 4. Render کارت‌ها با `innerHTML`

```js
container.innerHTML = projects
  .map((project) => `...`)
  .join("");
```

### 🔴 مشکل امنیتی — XSS

این داده‌ها مستقیماً داخل HTML قرار گرفته‌اند:

```js
project.image
project.title
project.client
work.title
```

اگر backend یا پنل مدیریت داده مخرب دریافت کند، می‌تواند HTML/attribute injection ایجاد کند.

مثلاً داده‌ای مانند:

```html
<img onerror="...">
```

یا payload مشابه داخل یک title/client ممکن است وارد DOM شود.

### نکته
حتی اگر backend «خودی» باشد، در frontend نباید ورودی خارجی را بدون escaping با `innerHTML` وارد کرد.

### راه‌حل
برای داده‌های متنی:
- `textContent`
- `createElement`
- template cloning
- یا HTML escaping واقعی

برای attributeها نیز باید validation/escaping مناسب انجام شود.

---

## تصویر

```html
<img
  src="${project.image}"
  alt="${project.title}"
>
```

### مشکلات

1. اگر `project.image` خالی باشد، تصویر شکسته می‌شود.
2. اگر URL معتبر نباشد، تصویر نمایش داده نمی‌شود.
3. `alt` بدون validation از API آمده است.
4. `loading="lazy"` وجود ندارد.
5. `decoding="async"` وجود ندارد.
6. fallback با `onerror` وجود ندارد.
7. width/height مشخص نیست؛ احتمال layout shift وجود دارد.

---

# 5. ساختار layout کارت اول

```html
<div class="flex items-center justify-between mt-5">
  <h3>...</h3>
  <div class="mt-3 w-full h-[2px] bg-orange-500"></div>
</div>
```

### 🟠 مشکل UI/Layout
در یک flex row، این دو عنصر:

- title
- line

در کنار هم قرار می‌گیرند.

اگر هدف این بوده که خط زیر عنوان باشد، ساختار فعلی احتمالاً اشتباه است.

به احتمال زیاد باید چیزی مشابه این باشد:

```html
<div class="mt-5">
  <h3>...</h3>
  <div class="mt-3 w-full h-[2px] ..."></div>
</div>
```

---

# 6. Render `works`

```js
${project.works.map((work) => work.title).join("  ")}
```

### 🔴 مشکل
فرض شده `works` همیشه Array است.

اگر:

```js
works: null
```

یا اصلاً وجود نداشته باشد:

```text
Cannot read properties of undefined/null (reading 'map')
```

### راه امن‌تر

```js
const works = Array.isArray(project.works)
  ? project.works
  : [];
```

---

### 🟡 مشکل HTML semantics

به‌جای:

```html
Work: Design  Development  SEO
```

از ساختار semantic مثل list استفاده شود:

```html
<ul>
  <li>Design</li>
  <li>Development</li>
  <li>SEO</li>
</ul>
```

---

# 7. Error Handling در `getCards()`

```js
} catch (err) {
  console.log(err);
  container.innerHTML = `<p> API error </p>`;
}
```

### مشکلات

- `console.log` بهتر است `console.error` باشد.
- پیام `API error` برای کاربر مفید نیست.
- loading state از قبل وجود ندارد.
- retry button وجود ندارد.
- empty state و error state از هم جدا نشده‌اند.
- اگر container null باشد، حتی داخل catch نیز این خط مشکل ایجاد می‌کند.

---

# 8. API_URL و بخش دوم Projects

```js
const API_URL =
  "http://127.0.0.1:8000/api/projects/";
```

### 🔴 مشکل
همان URL دوباره تعریف شده است.

باید فقط یک منبع برای endpoint داشته باشید.

---

```js
const projectsContainer = document.getElementById("projects-container");
const loadMoreButton = document.getElementById("load-more");
```

### 🔴 بحرانی‌ترین مشکل کد

در ادامه فایل، خود `load-more` بعداً ساخته می‌شود:

```js
loadMoreCentainer.innerHTML = createButton({
  text: "Load More Works",
  variant: "outline",
  id: "load-more",
});
```

اما:

```js
document.getElementById("load-more")
```

قبل از این عملیات اجرا شده است.

بنابراین:

```js
loadMoreButton === null
```

خواهد بود.

---

# 9. متغیرهای pagination

```js
let projects = [];
let currentPage = 0;
const projectsPerPage = 8;
```

### 🟢 نکات مثبت

- state ساده و قابل فهم است.
- اندازه page مشخص است.

### 🟡 نکته طراحی
`currentPage = 0` از نظر داخلی قابل قبول است، اما backend pagination با این مفهوم متفاوت است.

اگر API واقعاً pagination دارد، بهتر است یا:
- از pagination خود backend استفاده کنید
- یا کل مجموعه را یک بار دریافت کنید و client-side paginate کنید.

کد فعلی مشخص نمی‌کند کدام معماری هدف است.

---

# 10. `getProject()`

```js
projects = data.results;
showProjects();
```

### 🟡 مشکلات

1. بررسی نکرده‌اید `data.results` وجود دارد یا خیر.
2. اگر `projects` آرایه نباشد، `slice()` خطا می‌دهد.
3. داده‌ها مستقیم وارد state می‌شوند بدون normalize کردن.
4. اگر API صفحه‌بندی backend باشد، فقط همان صفحه اول دریافت می‌شود و `Load More` روی کل پروژه‌ها کار نمی‌کند.

### 🔴 نکته مهم درباره API Pagination

اگر response مثلاً:

```json
{
  "count": 30,
  "next": "...page=2",
  "previous": null,
  "results": [...]
}
```

باشد، `projects = data.results` فقط همان 8/10 مورد صفحه فعلی را ذخیره می‌کند.

در این حالت:

```js
projects.slice(...)
```

«Load More» واقعی نیست.

---

# 11. Error Handling `getProject()`

```js
if (projectsContainer) {
  projectsContainer.innerHTML = `
    <p class="col-span-full text-center">
      Failed to load projects.
    </p>
  `;
}
```

### 🟢 نکته مثبت
اینجا برخلاف `getCards()` بررسی `projectsContainer` انجام شده است.

### 🟡 مشکل
پیام انگلیسی و عمومی است و هیچ retry ندارد.

---

# 12. `showProjects()`

```js
const start = currentPage * projectsPerPage;
const end = start + projectsPerPage;
const currentProjects = projects.slice(start, end);
```

### 🟢 از نظر محاسبه صحیح است

اما وابسته است به اینکه:
- `projects` آرایه کامل باشد
- pagination backend وجود نداشته باشد

---

```js
projectsContainer.innerHTML = "";
```

### 🟡 مشکل UX
هر بار تمام DOM پاک و دوباره از ابتدا render می‌شود.

برای تعداد کم پروژه مشکلی نیست، ولی با تعداد زیاد بهتر است:
- فقط آیتم‌های جدید append شوند
- یا یک virtual/list strategy در نظر گرفته شود.

### 🔴 مشکل امنیتی
بعداً `innerHTML` با داده‌های API پر می‌شود و همان XSS problem اینجا نیز وجود دارد.

---

# 13. محاسبه grid position

```js
const position = index % 8;
```

### 🟡 نکته
این نوع layout مبتنی بر الگوی ثابت 8تایی است.

اگر design واقعاً بر اساس sequence هشت‌تایی ساخته شده، قابل قبول است.

اما بهتر است این منطق در یک تابع مستقل یا config مشخص شود.

---

```js
const colSpan =
  position === 3 || position === 4
    ? "lg:col-span-3"
    : "lg:col-span-2";
```

### 🟡 نکته
Magic numberها:

```text
3
4
8
2
3
```

مستقیماً در کد قرار گرفته‌اند.

بهتر است:

```js
const LARGE_CARD_POSITIONS = new Set([3, 4]);
```

تا intention روشن‌تر شود.

---

# 14. `worksHTML`

```js
const worksHTML = project.works
  .map((work) => `<p>${work.title}</p>`)
  .join("");
```

### 🔴 مشکلات

1. `works` ممکن است null/undefined باشد.
2. `work.title` مستقیماً با `innerHTML` وارد می‌شود.
3. برای چند item از چند `<p>` استفاده شده، در حالی که semantic list مناسب‌تر است.
4. اگر `work.title` خالی باشد، paragraph خالی ساخته می‌شود.

---

# 15. ساخت card با `document.createElement`

```js
const card = document.createElement("div");
```

### 🟢 نکته مثبت
این قسمت نسبت به `container.innerHTML = ...` ساختاریافته‌تر است.

اما بعداً دوباره:

```js
card.innerHTML = `...`
```

استفاده شده و مشکل XSS باقی می‌ماند.

---

# 16. کلاس‌های card

```js
card.className = `
  rounded-2xl
  bg-[#757984]
  overflow-hidden
  lg:bg-transparent
  ${colSpan}
`;
```

### 🟡 نکات

- رنگ hard-coded است.
- بهتر است در design tokens / Tailwind theme مشخص شود.
- `bg-[#757984]` یک magic style است.
- اگر design system دارید، بهتر است رنگ semantic تعریف کنید.

---

# 17. تصویر Projects

```html
<img
  src="${project.image}"
  alt="${project.title}"
  class="w-full h-auto block"
/>
```

### مشکلات

- XSS در attributeها.
- broken image handling وجود ندارد.
- lazy loading ندارد.
- `alt` احتمالاً title است؛ اگر تصویر صرفاً decorative باشد باید تصمیم accessibility مشخص شود.
- aspect ratio ثابت نیست.
- امکان layout shift وجود دارد.
- کیفیت/اندازه تصویر از backend control نشده است.

---

# 18. فونت

```html
<div class="py-3 px-1 text-center font-['Syne']">
```

### 🟡 مشکل Maintainability

فونت به صورت arbitrary Tailwind value در خود HTML تکرار نشده، ولی اگر در چندین صفحه همین pattern استفاده شود، نگهداری سخت می‌شود.

بهتر است:
- font family در theme تعریف شود
- یا class semantic داشته باشید.

---

# 19. نمایش Works / Title / Client

```html
${worksHTML}
<p class="font-bold text-[18px]">
  ${project.title}
</p>
<p>
  ${project.client}
</p>
```

### مشکلات

- hierarchy headingها رعایت نشده.
- title اصلی پروژه بهتر است `<h3>` یا `<h2>` باشد.
- client بدون label semantic در خروجی آمده است.
- data مستقیم از API وارد HTML می‌شود.

---

# 20. بررسی Load More

```js
if (end >= projects.length) {
  loadMoreButton.style.display = "none";
} else {
  loadMoreButton.style.display = "block";
}
```

### 🔴 Critical

`loadMoreButton` در زمان تعریف:

```js
const loadMoreButton = document.getElementById("load-more");
```

وجود نداشته است.

بنابراین در اولین `showProjects()`:

```js
loadMoreButton.style.display
```

باعث crash می‌شود.

**خطای محتمل:**

```text
Cannot read properties of null (reading 'style')
```

این یکی از جدی‌ترین bugهای فعلی است.

---

# 21. Event Listener دکمه Load More

```js
if (loadMoreButton) {
  loadMoreButton.addEventListener("click", () => {
    currentPage++;
    showProjects();
  });
}
```

### 🔴 مشکل

این `if` خطا نمی‌دهد، اما listener هم هیچ‌وقت به دکمه‌ای که بعداً ساخته می‌شود attach نمی‌شود.

ترتیب فعلی:

```text
1. getElementById("load-more")
2. احتمالاً null
3. if (loadMoreButton) => false
4. پایین‌تر دکمه ساخته می‌شود
5. هیچ listenerای روی دکمه جدید ثبت نشده
```

پس دکمه ظاهر می‌شود اما click آن کار نمی‌کند.

---

# 22. `getProject();`

```js
getProject();
```

### 🔴 مشکل ترتیب اجرا

این تابع قبل از ایجاد دکمه Load More اجرا می‌شود.

بنابراین:

```text
getProject()
 → showProjects()
 → loadMoreButton.style.display
 → null error
```

این ترتیب باید کاملاً اصلاح شود.

---

# 23. Footer

```js
import { renderFooter } from "./footer.js";
import { createButton } from "./components/button.js";

const footer = document.querySelector("#footer");
footer.innerHTML = renderFooter();
```

## 🔴 مشکل Critical

اگر `#footer` در زمان execution وجود نداشته باشد:

```js
footer.innerHTML
```

باعث crash می‌شود.

حداقل:

```js
if (footer) {
  footer.innerHTML = renderFooter();
}
```

اما راه بهتر این است که initialization کل page پس از آماده‌شدن DOM انجام شود.

---

## 🟡 مشکل import order

همه importها بهتر است ابتدای فایل باشند:

```js
import ...
import ...
import ...
```

بعد constants و logic.

از نظر ES Modules، محل top-level import الزاماً مثل CommonJS restriction نیست، ولی ترتیب فعلی readability را کاهش داده است.

---

# 24. Site Settings — درخواست دوم

```js
const response = await fetch(
  "http://127.0.0.1:8000/api/site-data/site-settings/",
);
```

### 🔴 Duplicate Request

همین endpoint در ابتدای فایل هم fetch شده بود.

به جای دو request:

```text
Header → Site Settings
Footer → Site Settings
```

باید:

```text
Site Settings → یک بار
              ↓
       Header + Footer
```

داشته باشید.

---

# 25. Footer Logo

```js
const FooterLogo = document.querySelector(".footer-logo img");
```

### 🟡 Naming

Convention در JavaScript معمولاً:

```js
const footerLogo = ...
```

است.

نام‌گذاری با حرف بزرگ برای variable معمولاً برای class/constructor رزرو می‌شود.

---

# 26. Copyright

```js
licenseText.textContent = data.copyright_text;
```

### 🟢 نکته مثبت

استفاده از:

```js
textContent
```

در اینجا امنیتی‌تر از `innerHTML` است.

این الگو برای داده‌های متنی مناسب است.

---

# 27. Email

```js
FooterEmail.href = `mailto:${data.email}`;
FooterEmail.textContent = data.email;
```

### 🟢 نکته مثبت

استفاده از `textContent` صحیح است.

### 🟡 نکته
باید email از سمت frontend validation شود یا حداقل وجود یک مقدار معتبر بررسی شود.

---

# 28. Address

```js
Address.textContent = data.address;
```

### 🟢 خوب
استفاده از `textContent`.

### 🟡 naming
بهتر:

```js
addressElement
```

---

# 29. Phone

```js
PhoneNumber.textContent = data.phone;
```

### 🟢 درست از نظر امنیتی

اما احتمالاً باید لینک تلفن نیز ساخته شود:

```html
<a href="tel:...">
```

تا در موبایل قابل کلیک باشد.

---

# 30. Social Links API

```js
const response = await fetch(
  "http://127.0.0.1:8000/api/site-data/social-links/",
);
```

### مشکلات

- URL hard-coded.
- duplicate fetch architecture.
- نبود loading state.
- نبود validation.
- نبود handling برای empty results.

---

## `social.results.forEach(...)`

### 🔴 مشکل احتمالی

فرض شده:

```js
social.results
```

حتماً array است.

اگر backend خروجی متفاوت دهد:

```text
social.results.forEach is not a function
```

---

# 31. انتخاب social link

```js
const socialLink = document.querySelector(
  `.footer-social[data-social="${item.name}"]`,
);
```

### 🟡 نکته

`item.name` از API وارد CSS selector شده است.

اگر مقدار نامعتبر یا دارای کاراکترهای خاص باشد، selector می‌تواند مشکل ایجاد کند.

برای داده‌های خارجی بهتر است:
- whitelist داشته باشید
- یا mapping ثابت استفاده کنید.

مثلاً:

```js
const socialMap = {
  github: "...",
  instagram: "...",
  linkedin: "...",
};
```

---

# 32. Social URL

```js
socialLink.href = item.url;
```

### 🔴 مشکل امنیتی / Data Validation

اگر backend اجازه دهد:

```text
javascript:...
```

در بعضی سناریوها می‌تواند رفتار ناامن ایجاد کند.

باید URL validation داشته باشید و schemeهای مجاز را محدود کنید، مثلاً:

```text
https:
http:
```

و در صورت نیاز:
```text
mailto:
```

---

# 33. Social Icon

```js
socialIcon.src = item.icon;
```

### مشکلات

- هیچ fallback ندارد.
- image URL validation ندارد.
- loading strategy ندارد.
- alt text در صورت نیاز به‌روزرسانی نمی‌شود.

---

# 34. Error Handling Social

```js
catch (error) {
  console.error("Social link", error);
}
```

### 🟡 مشکل

برای developer خوب است اما برای user state تغییری ایجاد نمی‌کند.

مثلاً اگر social links load نشوند، UI می‌تواند:
- hide
- disable
- placeholder
- retry

داشته باشد.

---

# 35. Buttons

## Explore Works

```js
const exploreWorksButton = document.querySelector("#explore-works-button");
```

### 🟡 مشکل
باز هم خارج از یک initialization lifecycle واحد اجرا می‌شود.

---

```js
exploreWorksButton.innerHTML = createButton({
  text: "EXPLORE WORKS",
  href: "./work.html",
  variant: "primary",
  icon: true,
});
```

### 🔴 امنیتی
اگر `createButton()` خروجی HTML string تولید کند، این خط از `innerHTML` استفاده می‌کند.

اگر ورودی‌های آن داخلی و ثابت باشند مشکل امنیتی مستقیم کمتر است، ولی بهتر است component API به DOM node یا safe template تبدیل شود.

### 🟡 Maintainability
دکمه‌ها در چند جای مختلف به شکل متفاوت initialize می‌شوند.

---

# 36. About Button

```js
aboutButton.innerHTML = createButton({
  text: "Discover More About Me",
  href: "#",
  variant: "primary",
});
```

### 🔴 مشکل UX/Functional

`href: "#"` معمولاً destination مشخصی ندارد.

نتیجه:
- صفحه به ابتدای viewport می‌رود
- کاربر به About واقعی منتقل نمی‌شود
- اگر هدف section about باشد باید مثلاً:
```text
href="#about"
```
باشد.

---

# 37. Explore More

```js
exploreMoreButton.innerHTML = createButton({
  text: "Explore More",
  variant: "outline",
});
```

### 🟡 نکته
`href` یا action مشخص نشده است.

اگر `createButton()` در نبود href یک `<button>` بسازد، باید معلوم باشد click آن چه می‌کند.

اگر anchor بدون href بسازد، accessibility و semantics مشکل‌دار می‌شود.

---

# 38. Load More Container

```js
const loadMoreCentainer = document.querySelector("#load-more-container");
```

### 🟡 Typo در نام متغیر

```js
Centainer
```

به جای:

```js
Container
```

ممکن است فعلاً runtime error ایجاد نکند، ولی برای maintainability بد است.

---

```js
loadMoreCentainer.innerHTML = createButton({
  text: "Load More Works",
  variant: "outline",
  id: "load-more",
});
```

### 🔴 مشکل

هیچ null check ندارد.

اگر container در صفحه‌ای وجود نداشته باشد:

```text
Cannot set properties of null
```

---

### 🔴 مشکل معماری
این دکمه **بعد از آنکه selector دکمه قبلی گرفته شده ساخته می‌شود**.

این دقیقاً دلیل bug اصلی Load More است.

---

# 39. مشکلات عمومی معماری

## 39.1 چند initialization مستقل

کد عملاً این ترتیب را دارد:

```text
Header initialization
↓
Header API

Projects cards API
↓
Projects API
↓
Footer render
↓
Site settings API
↓
Social API
↓
Buttons
↓
Load more button creation
```

این structure یک lifecycle مشخص ندارد.

بهتر است:

```text
main()
 ├─ initHeader()
 ├─ renderFooter()
 ├─ initProjects()
 ├─ initButtons()
 └─ loadSiteSettings()
```

---

# 40. مشکل اصلی DOM lifecycle

بخش بزرگی از bugها به این دلیل ایجاد شده‌اند که برخی عناصر:

- قبل از DOM آماده‌شدن query می‌شوند
- برخی بعداً ساخته می‌شوند
- برخی event listener قبل از ساخت‌شدن element ثبت می‌شود
- برخی `null` check دارند و برخی ندارند

این باید با یک الگوی واحد اصلاح شود.

---

# 41. مشکل duplicate responsibility

### Projects دو بار مدیریت می‌شود:

```text
getCards()
getProject()
```

هر دو:
- همان endpoint را call می‌کنند
- پروژه‌ها را render می‌کنند
- UI متفاوت می‌سازند

این باعث می‌شود در آینده وقتی model API تغییر کند، مجبور شوید چند بخش را همزمان تغییر دهید.

---

# 42. مشکل Single Source of Truth

اطلاعات پروژه در چند جا مستقل نگهداری می‌شود.

مثلاً:

```js
projects
data.results
const projects در getCards
```

بهتر است یک state واحد داشته باشید.

---

# 43. مشکل API Configuration

در فایل چند بار:

```text
http://127.0.0.1:8000/api/...
```

تکرار شده است.

### پیشنهاد ساختار

```js
const API_BASE_URL = "http://127.0.0.1:8000/api";

const API = {
  projects: `${API_BASE_URL}/projects/`,
  siteSettings: `${API_BASE_URL}/site-data/site-settings/`,
  socialLinks: `${API_BASE_URL}/site-data/social-links/`,
};
```

و در production از env/config استفاده شود.

---

# 44. مشکل environment separation

در حال حاضر کد مستقیماً به localhost متصل است.

برای سه environment معمولاً نیاز دارید:

```text
development
staging
production
```

و URL API باید بر اساس محیط تعیین شود.

در Vite می‌توان از:

```env
VITE_API_BASE_URL=...
```

استفاده کرد.

---

# 45. مشکل CORS

اگر frontend و backend روی originهای مختلف اجرا شوند، backend باید CORS را درست تنظیم کرده باشد.

مثلاً:

```text
Frontend:
http://127.0.0.1:5173

Backend:
http://127.0.0.1:8000
```

این‌ها origin یکسان نیستند.

بنابراین:
- CORS
- preflight در بعضی درخواست‌ها
- deployment domains

باید درست تنظیم شوند.

---

# 46. مشکل HTTP vs HTTPS

برای production باید API هم روی HTTPS باشد.

الگوی فعلی:

```text
https frontend
http API
```

مناسب production نیست.

---

# 47. مشکل Loading State

برای هیچ‌کدام از APIها وضعیت واقعی loading ندارید.

بهتر است UI مشخص کند:

```text
Loading...
```

و بعد:

```text
Success
Empty
Error
```

این چهار state باید از هم جدا باشند.

---

# 48. مشکل Empty State

فرض کنید API جواب بدهد:

```json
{
  "results": []
}
```

کد فقط container را خالی می‌کند.

بهتر است پیام واضحی نمایش داده شود:

```text
No projects available.
```

---

# 49. مشکل Retry

در صورت خطای موقت شبکه، کاربر نمی‌تواند:

```text
Retry
```

کند.

این موضوع برای APIهای remote مهم است.

---

# 50. مشکل مدیریت خطا

سه مدل error بهتر است جدا شوند:

### Network Error
اتصال وجود ندارد.

### HTTP Error
مثلاً:

```text
404
500
403
```

### Data Error
status = 200 ولی structure خراب است.

کد فعلی این‌ها را تقریباً همگی با یک پیام generic هندل می‌کند.

---

# 51. مشکل Type Safety

این پروژه JavaScript است و هیچ runtime validation یا TypeScript ندارد.

برای API data بهتر است حداقل schema validation انجام شود.

مثلاً با:
- Zod
- Valibot
- یا validation دستی

به‌خصوص برای:

```text
project
works
siteSettings
socialLinks
```

---

# 52. مشکل normalize نکردن data

بهتر است response را ابتدا normalize کنید:

```js
const projects = data.results.map(...)
```

و بعد render کنید.

در حال حاضر rendering مستقیماً به ساختار API وابسته است.

---

# 53. مشکل Coupling بالا

کد به IDها و classهای HTML وابستگی زیادی دارد:

```text
#logo
.cards-container
#projects-container
#load-more
#footer
.footer-logo
#license
.footer-email
.Address
.phone-number
...
```

اگر HTML تغییر کند، JS سریعاً می‌شکند.

راه بهتر:
- data attributes
- component root
- selectors مرکزی

---

# 54. مشکل Naming

موارد نیازمند بهبود:

| فعلی | بهتر |
|---|---|
| `getProject` | `loadProjects` |
| `getCards` | `renderFeaturedProjects` / `loadFeaturedProjects` |
| `FooterLogo` | `footerLogo` |
| `Address` | `addressElement` |
| `PhoneNumber` | `phoneElement` |
| `loadMoreCentainer` | `loadMoreContainer` |

---

# 55. مشکل API Function Naming

نام:

```js
getProject()
```

از نظر معنایی فقط یک project را تداعی می‌کند، اما تمام projects را می‌گیرد.

بهتر:

```js
fetchProjects()
```

یا:

```js
loadProjects()
```

---

# 56. مشکل عدم تفکیک Fetch از Render

در حال حاضر functionها همزمان:
- request می‌زنند
- data را transform می‌کنند
- DOM را تغییر می‌دهند
- error UI را مدیریت می‌کنند

بهتر است تفکیک شود:

```text
fetchProjects()
normalizeProjects()
renderProjects()
renderError()
```

---

# 57. مشکل تکرار Error Handling

چند بار همین pattern تکرار شده:

```js
try {
  const response = await fetch(...)
  if (!response.ok) ...
  const data = await response.json()
} catch (...)
```

بهتر است helper مشترک بسازید:

```js
async function apiFetch(url, options) {
  ...
}
```

---

# 58. مشکل عدم timeout

`fetch()` timeout پیش‌فرض مناسب برای UX ندارد.

برای requestهای حساس بهتر است `AbortController` و timeout داشته باشید.

مثلاً:

```text
10s / 15s
```

بسته به نیاز پروژه.

---

# 59. مشکل Race Condition احتمالی

اگر در آینده همزمان چند بار fetch انجام شود یا کاربر route را عوض کند، responseهای قدیمی ممکن است بعد از response جدید DOM را overwrite کنند.

فعلاً ساده است، اما architecture فعلی این زمینه را ایجاد می‌کند.

---

# 60. مشکل امنیتی URL تصاویر

`project.image` و `item.icon` باید فقط URLهای مورد قبول سیستم باشند.

بهتر است backend:
- validate
- sanitize
- storage policy

داشته باشد.

Frontend هم باید مقدار را فرضاً trusted تلقی نکند.

---

# 61. مشکل Accessibilty

موارد مهم:

- heading hierarchy مشخص نیست.
- linkهای social باید accessible name داشته باشند.
- تصاویر alt مناسب لازم دارند.
- دکمه Load More باید واقعاً button semantic باشد.
- loading/error/empty state بهتر است `aria-live` داشته باشد.
- focus state برای buttonها باید وجود داشته باشد.
- `href="#"` تجربه و دسترس‌پذیری مناسبی برای مقصد واقعی ندارد.

---

# 62. مشکل Performance

موارد مهم:

### Duplicate requests
بزرگ‌ترین مورد.

### Full rerender
در Load More تمام `projectsContainer` پاک و دوباره render می‌شود.

### Images
بدون:
```html
loading="lazy"
decoding="async"
```

### No request caching
Site Settings دو بار request می‌شود.

---

# 63. مشکل Responsive/UX احتمالی

کلاس:

```text
lg:col-span-3
lg:col-span-2
```

فرض می‌کند grid parent دقیقاً ساختار مورد انتظار دارد.

اما از خود این فایل مشخص نیست که:
- تعداد columns در parent چیست
- آیا `col-span-2` و `col-span-3` واقعاً مجموع مناسبی ایجاد می‌کنند
- mobile layout چگونه است

این مورد باید با HTML/CSS والد بررسی شود.

---

# 64. مشکل محتوای API و امنیت HTML

هرجا این الگو دیده می‌شود:

```js
innerHTML = `...${apiData}...`
```

باید flag شود.

در کد حاضر این موارد وجود دارند:

```text
project.image
project.title
project.client
work.title
createButton(...)
```

این‌ها باید بررسی امنیتی شوند.

---

# 65. مشکل وابستگی شدید به ساختار Backend

مثلاً:

```js
data.results
project.works
work.title
data.logo
data.copyright_text
data.email
data.address
data.phone
social.results
item.name
item.url
item.icon
```

اگر serializer/backend تغییر کند، چندین بخش frontend همزمان fail می‌شوند.

بهتر است یک لایه adapter ایجاد شود.

---

# 66. مشکل فقدان Contract بین Frontend و Backend

ساختار API باید مستند باشد.

مثلاً برای Projects:

```ts
type Project = {
  id: number;
  title: string;
  image: string;
  client: string;
  works: {
    title: string;
  }[];
};
```

و برای Site Settings:

```ts
type SiteSettings = {
  logo: string | null;
  copyright_text: string;
  email: string;
  address: string;
  phone: string;
};
```

این contract باید با backend هماهنگ باشد.

---

# 67. آیا `DOMContentLoaded` راه‌حل همه چیز است؟

خیر.

فقط بخشی از مشکل را حل می‌کند.

مشکل اصلی علاوه بر DOM readiness، **ترتیب ساخت elementهای dynamic** است.

حتی بعد از `DOMContentLoaded` نیز این ترتیب غلط است:

```text
find load-more
↓
getProject
↓
showProjects
↓
create load-more later
```

باید ترتیب تبدیل شود به:

```text
DOM ready
↓
render/create Load More
↓
get reference to Load More
↓
attach event
↓
fetch projects
↓
render
```

یا بهتر از آن، event delegation استفاده شود.

---

# 68. پیشنهاد معماری بهتر

ساختار پیشنهادی:

```text
main.js
│
├── imports
│
├── config
│
├── API helpers
│
├── main()
│   ├── initHeader()
│   ├── initFooter()
│   ├── initButtons()
│   ├── initProjects()
│   └── loadSiteData()
│
└── event listeners
```

---

# 69. ساختار پیشنهادی فایل‌ها

به جای یک فایل بسیار بزرگ:

```text
js/
├── main.js
├── api/
│   ├── client.js
│   ├── projects.js
│   ├── siteSettings.js
│   └── socialLinks.js
├── components/
│   ├── button.js
│   ├── projectCard.js
│   └── states.js
├── sections/
│   ├── header.js
│   ├── footer.js
│   └── projects.js
└── utils/
    ├── escapeHtml.js
    ├── validators.js
    └── dom.js
```

---

# 70. حداقل اصلاحات ضروری

## اصلاح 1 — یک API Base URL

```js
const API_BASE_URL = "http://127.0.0.1:8000/api";
```

و همه endpointها از همین استفاده کنند.

---

## اصلاح 2 — فقط یک بار Projects fetch شود

یکی از این دو باید حذف شود:

```js
getCards()
```

یا:

```js
getProject()
```

اگر واقعاً دو نمای متفاوت لازم دارید، یک fetch مشترک داشته باشید و دو render function جدا:

```js
renderFeaturedProjects(projects);
renderAllProjects(projects);
```

---

## اصلاح 3 — Load More قبل از استفاده ساخته شود

ترتیب صحیح:

```js
renderLoadMoreButton();
const loadMoreButton = document.getElementById("load-more");
loadMoreButton?.addEventListener(...);
```

---

## اصلاح 4 — قبل از DOM manipulation null check

مثلاً:

```js
const footer = document.querySelector("#footer");

if (footer) {
  footer.innerHTML = renderFooter();
}
```

---

## اصلاح 5 — `works` را validate کنید

```js
const works = Array.isArray(project.works)
  ? project.works
  : [];
```

---

## اصلاح 6 — `innerHTML` برای داده API حذف شود

برای text:

```js
element.textContent = project.title;
```

و برای عناصر:

```js
document.createElement(...)
```

استفاده شود.

---

## اصلاح 7 — IDهای ثابت برای ordering حذف شوند

به جای:

```js
const order = [1, 2, 3, 4];
```

از backend ordering استفاده شود.

---

# 71. اولویت‌بندی اصلاحات

## 🔴 Priority 0 — باید فوری اصلاح شود

1. `loadMoreButton === null` و crash داخل `showProjects()`
2. event listener دکمه dynamic
3. null handling برای `footer`
4. حذف duplicate Projects fetch
5. حذف direct API data → `innerHTML`
6. حذف localhost hard-code از production

---

## 🟠 Priority 1 — بسیار مهم

1. validation ساختار API
2. handling `works`
3. empty state
4. loading state
5. retry
6. image fallback
7. pagination strategy
8. URL validation

---

## 🟡 Priority 2 — کیفیت کد

1. naming
2. جدا کردن fetch/render
3. helper مشترک برای API
4. configuration مرکزی
5. حذف magic numbers
6. تفکیک فایل‌ها
7. حذف consoleهای debug

---

## 🟢 Priority 3 — بهبود UX/Accessibility

1. `href="#"` → مقصد واقعی
2. semantic headings
3. semantic list برای works
4. `aria-live` برای stateها
5. `loading="lazy"`
6. `decoding="async"`
7. focus states
8. clickable phone link

---

# 72. جدول نهایی خطاها

| # | مشکل | شدت | نوع |
|---:|---|---|---|
| 1 | `loadMoreButton` قبل از creation query شده | 🔴 | Runtime |
| 2 | `.style` روی `null` | 🔴 | Runtime |
| 3 | listener روی dynamic button ثبت نمی‌شود | 🔴 | Logic |
| 4 | `footer` بدون null check | 🔴 | Runtime |
| 5 | Projects دوبار fetch می‌شوند | 🔴 | Performance/Architecture |
| 6 | API data مستقیم داخل `innerHTML` | 🔴 | Security |
| 7 | ordering با `[1,2,3,4]` | 🔴 | Logic |
| 8 | `works.map` بدون validation | 🔴 | Runtime |
| 9 | API URL در چند جا تکرار شده | 🟠 | Maintainability |
| 10 | localhost hard-coded | 🟠 | Deployment |
| 11 | HTTP API در production | 🟠 | Network/Security |
| 12 | response schema validation ندارد | 🟠 | Robustness |
| 13 | loading state ندارد | 🟠 | UX |
| 14 | empty state ندارد | 🟠 | UX |
| 15 | retry ندارد | 🟠 | UX |
| 16 | image fallback ندارد | 🟡 | UX |
| 17 | lazy loading تصویر ندارد | 🟡 | Performance |
| 18 | timeout ندارد | 🟡 | Network |
| 19 | `getProject` نام گمراه‌کننده | 🟡 | Naming |
| 20 | `loadMoreCentainer` typo | 🟡 | Naming |
| 21 | variables با PascalCase | 🟡 | Style |
| 22 | magic numbers در grid/order | 🟡 | Maintainability |
| 23 | `href="#"` | 🟠 | UX |
| 24 | `Explore More` action مشخص ندارد | 🟡 | UX |
| 25 | heading semantics ضعیف | 🟡 | Accessibility |
| 26 | phone لینک `tel:` ندارد | 🟢 | UX |
| 27 | social URL validation ندارد | 🔴 | Security |
| 28 | image URL validation ندارد | 🟡 | Security/Robustness |
| 29 | error states کاملاً generic هستند | 🟡 | UX |
| 30 | fetch/render/data logic در یک فایل متراکم شده | 🟠 | Architecture |
| 31 | importها در چند بخش پخش شده‌اند | 🟢 | Style |
| 32 | Site Settings دو بار fetch می‌شود | 🟠 | Performance |
| 33 | DOM lifecycle یکپارچه نیست | 🔴 | Architecture |
| 34 | backend pagination با client pagination ممکن است ناسازگار باشد | 🔴 | Logic |
| 35 | state واحد برای پروژه‌ها وجود ندارد | 🟠 | Architecture |

---

# 73. نتیجه فنی

کد از نظر ایده کلی قابل فهم است و بخش زیادی از منطق ساده frontend را درست دنبال می‌کند، اما در وضعیت فعلی چند bug واقعی و چند مشکل معماری مهم دارد که در production یا حتی اجرای بعضی صفحات می‌توانند باعث crash یا رفتار ناقص شوند.

مهم‌ترین زنجیره خطا این است:

```text
#load-more هنوز ساخته نشده
        ↓
getElementById("load-more") → null
        ↓
event listener ثبت نمی‌شود
        ↓
getProject()
        ↓
showProjects()
        ↓
loadMoreButton.style.display
        ↓
Runtime Error
```

در کنار آن، بزرگ‌ترین مشکل امنیتی:

```text
API data
   ↓
template string
   ↓
innerHTML
   ↓
XSS risk
```

و بزرگ‌ترین مشکل معماری:

```text
دو بار fetch پروژه
+
دو منطق render
+
دو بار fetch Site Settings
+
DOM initialization پراکنده
```

است.

---

# 74. ترتیب پیشنهادی بازنویسی

برای بازنویسی کامل این فایل، ترتیب مناسب این است:

```text
1. انتقال تمام importها به ابتدای فایل
2. تعریف API_BASE_URL
3. ساخت apiFetch helper
4. ساخت fetchSiteSettings()
5. ساخت fetchSocialLinks()
6. ساخت fetchProjects()
7. ساخت renderHeader()
8. ساخت renderFooter()
9. ساخت renderFeaturedProjects()
10. ساخت renderProjectGrid()
11. ساخت setupButtons()
12. ساخت setupLoadMore()
13. ایجاد یک main()
14. اجرای main بعد از آماده شدن DOM
15. حذف duplicate fetchها
16. حذف HTML injection ناامن
17. اضافه کردن loading/error/empty state
18. اضافه کردن image fallback
19. اصلاح pagination
20. تست production build
```

---

# 75. چک‌لیست تست بعد از اصلاح

### DOM
- [ ] صفحه با script در `<head>` و `<body>` هر دو تست شده
- [ ] نبودن `#footer` باعث crash نمی‌شود
- [ ] نبودن `#projects-container` باعث crash نمی‌شود
- [ ] نبودن `#load-more-container` باعث crash نمی‌شود

### API
- [ ] API 200
- [ ] API 404
- [ ] API 500
- [ ] Network offline
- [ ] response خراب
- [ ] response خالی
- [ ] `works: []`
- [ ] `works: null`

### Projects
- [ ] تعداد کمتر از 8
- [ ] دقیقاً 8
- [ ] بیشتر از 8
- [ ] click روی Load More
- [ ] آخرین page
- [ ] pagination backend

### Security
- [ ] title حاوی HTML
- [ ] client حاوی HTML
- [ ] work title حاوی HTML
- [ ] social URL نامعتبر
- [ ] image URL نامعتبر

### Accessibility
- [ ] alt
- [ ] heading hierarchy
- [ ] keyboard navigation
- [ ] focus state
- [ ] loading announcement
- [ ] error announcement

---

# 76. جمع‌بندی

کد فعلی **صرفاً با چند تغییر کوچک تمیز نمی‌شود**؛ بهتر است بخش Projects و initialization کل صفحه بازطراحی شود.

از بین تمام موارد، اصلاح این 6 مورد بیشترین اثر را دارد:

```text
1. اصلاح lifecycle و ترتیب ساخت DOM
2. اصلاح کامل Load More
3. حذف duplicate fetch
4. حذف innerHTML برای داده API
5. مرکزی کردن API configuration
6. مشخص کردن pagination واقعی
```

بعد از این‌ها می‌توان سراغ refactor، type safety، accessibility و performance رفت.

---

## نسخه نرمال‌شده ساختار فعلی برای ارجاع

> این بخش فقط برای تعیین مبنای شماره خطوط گزارش است.

```js
1  console.log("SCRIPT WORKING");
2
3  // mobileMenu and Header
4  import { createHeader, initHeaderMenu } from "./header.js";
5
6  document.addEventListener("DOMContentLoaded", async () => {
7    const header = createHeader();
8    document.body.prepend(header);
9    initHeaderMenu();
10
11   try {
12     const response = await fetch("http://127.0.0.1:8000/api/site-data/site-settings/");
13     if (!response.ok) {
14       throw new Error("Error in API");
15     }
16     const data = await response.json();
17     console.log(data);
18     if (data.logo) {
19       const logo = document.querySelector("#logo img");
20       logo.src = data.logo;
21     }
22   } catch (error) {
23     console.error("API Error:", error);
24   }
25 });
26
27 // get cards with api
28 const container = document.querySelector(".cards-container");
29 async function getCards() {
30   try {
31     const res = await fetch("http://127.0.0.1:8000/api/projects/");
32     if (!res.ok) {
33       throw new Error("API error");
34     }
35     const data = await res.json();
36     console.log(data);
37     const projects = [...data.results].sort((a, b) => {
38       const order = [1, 2, 3, 4];
39       return order.indexOf(a.id) - order.indexOf(b.id);
40     });
41
42     container.innerHTML = projects.map((project) => `...`).join("");
43   } catch (err) {
44     console.log(err);
45     container.innerHTML = `<p>API error</p>`;
46   }
47 }
48 getCards();
49
50 // get Cards of my works from API
51 const API_URL = "http://127.0.0.1:8000/api/projects/";
52 const projectsContainer = document.getElementById("projects-container");
53 const loadMoreButton = document.getElementById("load-more");
54 let projects = [];
55 let currentPage = 0;
56 const projectsPerPage = 8;
57
58 async function getProject() {
59   try {
60     const response = await fetch(API_URL);
61     if (!response.ok) {
62       throw new Error(`Error: ${response.status}`);
63     }
64     const data = await response.json();
65     console.log(data);
66     projects = data.results;
67     showProjects();
68   } catch (error) {
69     console.error("Error:", error);
70     if (projectsContainer) {
71       projectsContainer.innerHTML = `...`;
72     }
73   }
74 }
75
76 function showProjects() {
77   const start = currentPage * projectsPerPage;
78   const end = start + projectsPerPage;
79   const currentProjects = projects.slice(start, end);
80   projectsContainer.innerHTML = "";
81
82   currentProjects.forEach((project, index) => {
83     const card = document.createElement("div");
84     const position = index % 8;
85     const colSpan =
86       position === 3 || position === 4
87         ? "lg:col-span-3"
88         : "lg:col-span-2";
89
90     card.className = `... ${colSpan}`;
91
92     const worksHTML = project.works
93       .map((work) => `<p>${work.title}</p>`)
94       .join("");
95
96     card.innerHTML = `...`;
97     projectsContainer.appendChild(card);
98   });
99
100  if (end >= projects.length) {
101    loadMoreButton.style.display = "none";
102  } else {
103    loadMoreButton.style.display = "block";
104  }
105 }
106
107 if (loadMoreButton) {
108   loadMoreButton.addEventListener("click", () => {
109     currentPage++;
110     showProjects();
111   });
112 }
113
114 getProject();
115
116 // render footer
117 import { renderFooter } from "./footer.js";
118 import { createButton } from "./components/button.js";
119 const footer = document.querySelector("#footer");
120 footer.innerHTML = renderFooter();
121
122 // site settings api
123 try {
124   const response = await fetch("http://127.0.0.1:8000/api/site-data/site-settings/");
125   ...
126 } catch (error) {
127   console.error("Site Settings:", error);
128 }
129
130 // social link api
131 try {
132   const response = await fetch("http://127.0.0.1:8000/api/site-data/social-links/");
133   ...
134 } catch (error) {
135   console.error("Social link", error);
136 }
137
138 // components
139 const exploreWorksButton = document.querySelector("#explore-works-button");
140 if (exploreWorksButton) {
141   exploreWorksButton.innerHTML = createButton({...});
142 }
143
144 const aboutButton = document.querySelector("#about-button");
145 if (aboutButton) {
146   aboutButton.innerHTML = createButton({...});
147 }
148
149 const exploreMoreButton = document.querySelector("#explore-more-button");
150 if (exploreMoreButton) {
151   exploreMoreButton.innerHTML = createButton({...});
152 }
153
154 const loadMoreCentainer = document.querySelector("#load-more-container");
155 if (loadMoreCentainer) {
156   loadMoreCentainer.innerHTML = createButton({
157     text: "Load More Works",
158     variant: "outline",
159     id: "load-more",
160   });
161 }
```

---

**نتیجه نهایی:** در کد فعلی، مهم‌ترین عامل ناپایداری «ترتیب اجرای کد و ساخت عناصر dynamic» است؛ بعد از آن «دو بار fetch کردن منابع»، «استفاده مستقیم از API data با innerHTML» و «وابستگی شدید به localhost و ساختار فعلی response» قرار دارند.
