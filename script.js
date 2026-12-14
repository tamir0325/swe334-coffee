// ===== 02 Миний аялал: картууд массиваас үүснэ =====
const stages = [
  {
    no: 1,
    title: "HTML + CSS",
    learned:
      "Div-ээр бүхнийг барихын оронд header, main, section гэх мэт семантик таг ашиглах нь хайлтын систем болон дэлгэц уншигчид ойлгомжтой болгодгийг ойлгосон. Flexbox, Grid хоёрыг хэзээ алийг нь сонгохыг сурсан.",
    code: `.cards {
  display: grid;
  grid-template-columns: 1fr;
}
@media (min-width: 768px) {
  .cards { grid-template-columns: 1fr 1fr; }
}`,
  },
  {
    no: 2,
    title: "JavaScript",
    learned:
      "Хуудсыг амьд болгодог зүйл бол DOM. Элемент сонгож, event сонсож, массиваас HTML үүсгэх нь бүх интерактив зүйлийн суурь гэдгийг мэдэрсэн.",
    code: `btn.addEventListener("click", () => {
  count++;
  label.textContent = \`Дарсан: \${count}\`;
});`,
  },
  {
    no: 3,
    title: "React",
    learned:
      "UI-г жижиг component болгон хувааж, state өөрчлөгдөхөд React өөрөө дахин зурдаг. Би DOM-ийг гараар биш, өгөгдлөөр удирддаг болсон.",
    code: `function Counter() {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>{n}</button>;
}`,
  },
  {
    no: 4,
    title: "Router ба олон хуудас",
    learned:
      "Хуудас дахин ачаалахгүйгээр олон хуудастай мэт ажилладаг SPA-г React Router-ээр хийж, URL-ээс параметр (жишээ нь аяллын id) уншиж сурсан.",
    code: `<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/tour/:id" element={<Tour />} />
</Routes>`,
  },
  {
    no: 6,
    title: "Өгөгдлийн сан ба SQL",
    learned:
      "Хүснэгтүүдийн хоорондын холбоог primary/foreign key-ээр зохион байгуулж, JOIN-оор нэг query-д хэрэгтэй бүх өгөгдлөө авахыг давтсан. Oracle дадлагын туршлага маш их тусалсан.",
    code: `SELECT t.title, COUNT(b.id) AS bookings
FROM tours t
LEFT JOIN bookings b ON b.tour_id = t.id
GROUP BY t.title;`,
  },
  {
    no: 8,
    title: "Нэвтрэлт ба аюулгүй байдал",
    learned:
      "Хэрэглэгчийн оруулсан зүйлд хэзээ ч итгэж болохгүй. Supabase Auth болон Row Level Security-ээр хүн бүр зөвхөн өөрийн өгөгдлийг хардаг болгосон.",
    code: `create policy "own bookings"
on bookings for select
using (auth.uid() = user_id);`,
  },
  {
    no: 9,
    title: "Deploy ба production",
    learned:
      "Localhost дээр ажилласан нь хангалтгүй. GitHub руу push хийхэд Vercel автоматаар build хийж байршуулдаг, нууц түлхүүрүүд env хувьсагчаар л дамждаг гэдгийг өөрийн алдаан дээрээс сурсан.",
    code: `git add .
git commit -m "feat: coffee section"
git push origin main   # → Vercel auto-deploy`,
  },
  {
    no: 11,
    title: "Хүртээмж",
    learned:
      "Сайт бүх хүнд зориулагдсан байх ёстой. Зураг бүрт alt, input бүрт label, гараар (Tab) бүрэн удирдагдах боломжийг одоо анхнаасаа бодож хийдэг болсон.",
    code: `<label for="name">Таны нэр</label>
<input id="name" required />
<img src="me.png" alt="Тамирын зураг" />`,
  },
];

const journeyList = document.getElementById("journey-list");

stages.forEach((stage) => {
  const li = document.createElement("li");
  li.className = "stage-card";

  const top = document.createElement("div");
  top.className = "stage-top";

  const badge = document.createElement("span");
  badge.className = "stage-badge";
  badge.setAttribute("aria-hidden", "true");
  badge.textContent = stage.no;

  const heading = document.createElement("div");
  const label = document.createElement("span");
  label.className = "stage-label";
  label.textContent = `Шат ${stage.no}`;
  const h3 = document.createElement("h3");
  h3.textContent = stage.title;
  heading.append(label, h3);
  top.append(badge, heading);

  const p = document.createElement("p");
  p.textContent = stage.learned;

  const pre = document.createElement("pre");
  const code = document.createElement("code");
  code.textContent = stage.code;
  pre.appendChild(code);

  li.append(top, p, pre);
  journeyList.appendChild(li);
});

// ===== 05 Кофе хандив =====
const PRICE_PER_CUP = 5000;
const STORAGE_KEY = "tamir-coffee-supporters";

const form = document.getElementById("coffee-form");
const sizeButtons = document.querySelectorAll(".size-btn");
const nameInput = document.getElementById("donor-name");
const messageInput = document.getElementById("donor-message");
const nameError = document.getElementById("name-error");
const donateAmount = document.getElementById("donate-amount");
const thanks = document.getElementById("thanks");
const supportersList = document.getElementById("supporters");
const totalEl = document.getElementById("total");
const emptyEl = document.getElementById("empty");

let selectedCups = 1;
let supporters = loadSupporters();

const formatMNT = (n) => n.toLocaleString("en-US") + "₮";

// localStorage-аас JSON.parse-аар унших
function loadSupporters() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const data = raw ? JSON.parse(raw) : [];
    return Array.isArray(data) ? data : [];
  } catch (err) {
    return [];
  }
}

// localStorage-д JSON.stringify-аар хадгалах
function saveSupporters() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(supporters));
  } catch (err) {
    // хадгалах боломжгүй орчин (private mode гэх мэт) — жагсаалт санах ойд үлдэнэ
  }
}

// Кофены хэмжээ сонгох 3 товч
sizeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    sizeButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-pressed", "true");
    selectedCups = Number(btn.dataset.cups);
    donateAmount.textContent = formatMNT(selectedCups * PRICE_PER_CUP);
  });
});

nameInput.addEventListener("input", () => {
  if (nameInput.value.trim()) {
    nameError.textContent = "";
    nameInput.classList.remove("invalid");
    nameInput.removeAttribute("aria-invalid");
  }
});

// Дэмжигчдийн самбарыг зурах — хэрэглэгчийн текст зөвхөн textContent-оор
function renderSupporters() {
  supportersList.replaceChildren();

  supporters
    .slice()
    .reverse()
    .forEach((s) => {
      const li = document.createElement("li");
      li.className = "supporter";

      const top = document.createElement("div");
      top.className = "supporter-top";

      const name = document.createElement("span");
      name.className = "supporter-name";
      name.textContent = s.name;

      const cups = document.createElement("span");
      cups.className = "supporter-cups";
      cups.textContent = `${"☕".repeat(s.cups)} ${formatMNT(s.cups * PRICE_PER_CUP)}`;

      top.append(name, cups);
      li.appendChild(top);

      if (s.message) {
        const msg = document.createElement("p");
        msg.className = "supporter-msg";
        msg.textContent = s.message;
        li.appendChild(msg);
      }

      const time = document.createElement("p");
      time.className = "supporter-time";
      time.textContent = new Date(s.date).toLocaleString("mn-MN");
      li.appendChild(time);

      supportersList.appendChild(li);
    });

  const totalCups = supporters.reduce((sum, s) => sum + s.cups, 0);
  totalEl.textContent = `☕ ${totalCups} кофе · ${formatMNT(totalCups * PRICE_PER_CUP)}`;
  emptyEl.hidden = supporters.length > 0;
}

// "Хандивлах"
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const message = messageInput.value.trim();

  if (!name) {
    nameError.textContent = "Нэрээ бичнэ үү.";
    nameInput.classList.add("invalid");
    nameInput.setAttribute("aria-invalid", "true");
    nameInput.focus();
    thanks.textContent = "";
    return;
  }

  supporters.push({
    name,
    message,
    cups: selectedCups,
    date: new Date().toISOString(),
  });
  saveSupporters();
  renderSupporters();

  thanks.textContent = `Баярлалаа, ${name}! ${selectedCups} кофе маань урам өглөө ☕💛`;
  form.reset();
});

renderSupporters();
