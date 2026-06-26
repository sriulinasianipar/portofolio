// 1. MANAGEMENT LIGHTING MODE (DARK/LIGHT THEME CONTROL)
const themeToggleBtn = document.getElementById('theme-toggle');
const themeToggleIcon = document.getElementById('theme-toggle-icon');
const themeText = document.getElementById('theme-text');

function updateThemeText(isDark) {
    if (themeText) {
        themeText.textContent = isDark ? "Dark" : "Light";
    }
}

if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
    themeToggleIcon.classList.replace('fa-moon', 'fa-sun');
    updateThemeText(true);
} else {
    document.documentElement.classList.remove('dark');
    themeToggleIcon.classList.replace('fa-sun', 'fa-moon');
    updateThemeText(false);
}

themeToggleBtn.addEventListener('click', () => {
    if (document.documentElement.classList.contains('dark')) {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
        themeToggleIcon.classList.replace('fa-sun', 'fa-moon');
        updateThemeText(false);
    } else {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
        themeToggleIcon.classList.replace('fa-moon', 'fa-sun');
        updateThemeText(true);
    }
});

// 2. DATA SERTIFIKAT + PATH FILE GAMBAR
const myCertificates = [
    {
        title: "Essential Skills Program Magang Nasional",
        issuer: "Universitas / Himpunan Mahasiswa",
        date: "2026",
        image: "sertifikat.png", 
        icon: "fa-solid fa-ribbon text-red-500"
    }
];

const certificatesGrid = document.getElementById('certificates-grid');

// Render Sertifikat Komponen Gambar Visual
function displayCertificates() {
    if (!certificatesGrid) return;
    certificatesGrid.innerHTML = myCertificates.map(cert => `
        <div class="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-md border border-slate-200/60 dark:border-slate-800 hover:shadow-xl transition duration-300 flex flex-col justify-between">
            <div class="relative bg-slate-100 dark:bg-slate-950 h-44 overflow-hidden border-b border-slate-100 dark:border-slate-800">
                <img src="${cert.image}" alt="${cert.title}" class="w-full h-full object-cover transform hover:scale-105 transition duration-500 bg-slate-200 dark:bg-slate-800">
            </div>
            <div class="p-5 flex-1 flex flex-col justify-between">
                <div>
                    <div class="flex items-center gap-2 mb-2">
                        <i class="${cert.icon} text-sm"></i>
                        <span class="text-[11px] uppercase tracking-wider font-semibold text-slate-400 font-mono">${cert.date}</span>
                    </div>
                    <h3 class="font-bold text-base text-slate-900 dark:text-white leading-snug tracking-tight mb-1">${cert.title}</h3>
                    <p class="text-xs text-slate-500 dark:text-slate-400">${cert.issuer}</p>
                </div>
                <div class="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800/60 flex justify-end">
                    <a href="${cert.image}" target="_blank" class="text-xs font-medium text-brand hover:underline inline-flex items-center gap-1.5">
                        <i class="fa-solid fa-arrow-up-right-from-square"></i> Lihat Penuh
                    </a>
                </div>
            </div>
        </div>
    `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
    displayCertificates();
});