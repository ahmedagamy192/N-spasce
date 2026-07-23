
const API_KEY = import.meta.env.VITE_NASA_API_KEY;

const url = `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}`;

async function fetchNasaApod() {
  const container = document.getElementById("space-container");

  try {

    container.innerHTML = `
      <div class="flex flex-col items-center justify-center p-12 space-y-4">
        <div class="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
        <p class="text-slate-400 animate-pulse">جاري الاتصال بمرصد ناسا...</p>
      </div>
    `;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("error : 404");
    }

    const data = await response.json();

    renderSpaceCard(data);
  } catch (error) {
    container.innerHTML = `
      <div class="p-6 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-center">
        <i class="fas fa-exclamation-triangle text-2xl mb-2"></i>
        <p>حدث خطأ أثناء جلب صورة اليوم: ${error.message}</p>
      </div>
    `;
  }
}

function renderSpaceCard(data) {
  const container = document.getElementById("space-container");

  container.innerHTML = `
    <div class="group relative max-w-4xl mx-auto bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-2xl overflow-hidden shadow-2xl transition-all duration-500 hover:border-indigo-500/50 hover:shadow-indigo-500/10">

      <!-- خلفية متوهجة مضيئة خفيفة خلف الكارت -->
      <div class="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-500"></div>

      <div class="relative grid grid-cols-1 lg:grid-cols-12 gap-0">

        <!-- قسم الصورة/الفيديو من ناسا -->
        <div class="lg:col-span-7 overflow-hidden relative min-h-[300px] lg:min-h-[450px]">
          <img
            src="${data.url}"
            alt="${data.title}"
            class="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent lg:hidden"></div>

          <!-- شارة التاريخ -->
          <span class="absolute top-4 right-4 bg-slate-950/80 backdrop-blur-md text-indigo-400 text-xs font-semibold px-3 py-1.5 rounded-full border border-indigo-500/30">
            <i class="far fa-calendar-alt ml-1.5"></i> ${data.date}
          </span>
        </div>

        <!-- قسم التفاصيل والنصوص -->
        <div class="lg:col-span-5 p-6 lg:p-8 flex flex-col justify-between space-y-4 bg-slate-950/40">
          <div>
            <div class="flex items-center space-x-2 space-x-reverse text-indigo-400 text-sm font-medium mb-2">
              <i class="fas fa-user-astronaut"></i>
              <span>صورة اليوم الفلكية (APOD)</span>
            </div>

            <h3 class="text-2xl font-bold text-white mb-3 leading-snug group-hover:text-indigo-300 transition-colors">
              ${data.title}
            </h3>

            <p class="text-slate-300 text-sm leading-relaxed line-clamp-6 font-light">
              ${data.explanation}
            </p>
          </div>

          <!-- أزرار تفاعلية وشعار ناسا -->
          <div class="pt-4 border-t border-slate-800/80 flex items-center justify-between">
            <span class="text-xs text-slate-400 font-mono">
              &copy; NASA Open API
            </span>
            <a
              href="${data.hdurl || data.url}"
              target="_blank"
              class="inline-flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg shadow-lg shadow-indigo-600/30 transition-all duration-300 transform active:scale-95"
            >
              عرض بالدقة العالية HD
              <i class="fas fa-external-link-alt mr-2 text-[10px]"></i>
            </a>
          </div>

        </div>

      </div>
    </div>
  `;
}




function activateSection(sectionName) {
  const sections = document.querySelectorAll(".app-section");
  const navLinks = document.querySelectorAll(".nav-link[data-section]");

  sections.forEach((section) => {
    section.classList.toggle("hidden", section.dataset.section !== sectionName);
  });

  navLinks.forEach((link) => {
    const isActive = link.dataset.section === sectionName;
    link.classList.toggle("bg-blue-500/10", isActive);
    link.classList.toggle("text-blue-400", isActive);
    link.classList.toggle("text-slate-300", !isActive);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".nav-link[data-section]");

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const targetSection = link.dataset.section;
      if (!targetSection) return;

      activateSection(targetSection);

      if (targetSection === "planets") {
        fetchNasaApod();
      }
      
      if (targetSection === "launches") {
        fetchNasaApod();
      }

    });
  });

  activateSection("today-in-space");
});

window.fetchNasaApod = fetchNasaApod;
