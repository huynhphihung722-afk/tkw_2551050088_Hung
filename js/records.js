// Dữ liệu mặc định phòng trường hợp fetch bị chặn do CORS (file://)
const DEFAULT_RECORDS = [
  {
    id: "NFLX-ST4-01",
    title: "Stranger Things 4",
    category: "Phim bộ",
    status: "da-chot",
    duration: "9 tập • 4K HDR",
    views: 140000000,
    date: "2026-07-26"
  },
  {
    id: "NFLX-WED-02",
    title: "Wednesday",
    category: "Phim bộ",
    status: "da-chot",
    duration: "8 tập • Full HD",
    views: 125000000,
    date: "2026-07-25"
  },
  {
    id: "NFLX-IRM-03",
    title: "The Irishman",
    category: "Phim điện ảnh",
    status: "huy",
    duration: "209 phút • 4K",
    views: 45000000,
    date: "2026-07-24"
  },
  {
    id: "NFLX-CBP-04",
    title: "Cyberpunk: Edgerunners",
    category: "Hoạt hình",
    status: "da-chot",
    duration: "10 tập • Full HD",
    views: 89000000,
    date: "2026-07-23"
  },
  {
    id: "NFLX-ODP-05",
    title: "Our Planet II",
    category: "Phim tài liệu",
    status: "dang-xu-ly",
    duration: "4 tập • 4K HDR",
    views: 62000000,
    date: "2026-07-22"
  }
];

const state = {
  records: [],
  query: "",
  category: "all",
  status: "all",
  sort: "date-desc",
  loading: true,
  error: null
};

const numberFormatter = new Intl.NumberFormat('vi-VN');

const sorters = {
  "date-desc": (a, b) => b.date.localeCompare(a.date),
  "views-desc": (a, b) => b.views - a.views
};

function debounce(fn, delay = 300) {
  let id;
  return (...args) => {
    clearTimeout(id);
    id = setTimeout(() => fn(...args), delay);
  };
}

async function loadRecords() {
  const saved = localStorage.getItem("netflix_records");
  if (saved) {
    state.records = JSON.parse(saved);
    return;
  }

  try {
    const res = await fetch("./data/records.json");
    if (!res.ok) throw new Error(`Lỗi status: ${res.status}`);
    state.records = await res.json();
  } catch (err) {
    // Tự động chuyển sang dữ liệu mặc định nếu fetch bị trình duyệt chặn
    state.records = DEFAULT_RECORDS;
  }
  saveToStorage();
}

function saveToStorage() {
  localStorage.setItem("netflix_records", JSON.stringify(state.records));
}

function visibleRecords() {
  const q = state.query.trim().toLowerCase();
  return state.records
    .filter(r => state.category === "all" || r.category === state.category)
    .filter(r => state.status === "all" || r.status === state.status)
    .filter(r => !q || r.title.toLowerCase().includes(q) || r.id.toLowerCase().includes(q))
    .sort(sorters[state.sort] || sorters["date-desc"]);
}

function render() {
  const tbody = document.getElementById("records-tbody");
  const countEl = document.getElementById("record-count");
  if (!tbody) return;

  if (state.loading) {
    tbody.innerHTML = `<tr><td colspan="8" class="p-8 text-center text-ink-muted animate-pulse">Đang tải danh sách phim...</td></tr>`;
    return;
  }

  const list = visibleRecords();
  if (countEl) {
    countEl.textContent = `Hiển thị ${list.length} / ${state.records.length} bộ phim`;
  }

  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" class="p-8 text-center text-ink-muted">Không tìm thấy bộ phim nào phù hợp.</td></tr>`;
    return;
  }

  const template = document.getElementById("row-template");
  const rows = list.map(record => {
    const row = template.content.firstElementChild.cloneNode(true);

    row.querySelector("[data-cell='id']").textContent = record.id;
    row.querySelector("[data-cell='title']").textContent = record.title;
    row.querySelector("[data-cell='category']").textContent = record.category;
    row.querySelector("[data-cell='duration']").textContent = record.duration;

    const badge = row.querySelector("[data-cell='status-badge']");
    if (record.status === "da-chot") {
      badge.textContent = "Đang phát hành";
      badge.className = "px-2.5 py-1 rounded-full text-xs font-bold bg-green-500/20 text-green-400 border border-green-500/30";
    } else if (record.status === "dang-xu-ly") {
      badge.textContent = "Sắp ra mắt";
      badge.className = "px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30";
    } else {
      badge.textContent = "Đã ẩn";
      badge.className = "px-2.5 py-1 rounded-full text-xs font-bold bg-red-500/20 text-red-400 border border-red-500/30";
    }

    row.querySelector("[data-cell='views']").textContent = `${numberFormatter.format(record.views)} lượt xem`;
    row.querySelector("[data-cell='date']").textContent = record.date;

    row.querySelector("[data-action='delete']").addEventListener('click', () => {
      state.records = state.records.filter(r => r.id !== record.id);
      saveToStorage();
      render();
    });

    return row;
  });

  tbody.replaceChildren(...rows);
}

export function initRecordsTable() {
  const searchInput = document.getElementById("search-input");
  const catSelect = document.getElementById("filter-category");
  const statusSelect = document.getElementById("filter-status");
  const sortSelect = document.getElementById("sort-select");
  const resetBtn = document.getElementById("reset-storage-btn");

  if (searchInput) {
    searchInput.addEventListener('input', debounce((e) => {
      state.query = e.target.value;
      render();
    }, 300));
  }

  if (catSelect) catSelect.addEventListener('change', (e) => { state.category = e.target.value; render(); });
  if (statusSelect) statusSelect.addEventListener('change', (e) => { state.status = e.target.value; render(); });
  if (sortSelect) sortSelect.addEventListener('change', (e) => { state.sort = e.target.value; render(); });

  if (resetBtn) {
    resetBtn.addEventListener('click', async () => {
      localStorage.removeItem("netflix_records");
      state.loading = true;
      render();
      try {
        await loadRecords();
      } catch (err) {
        console.error(err);
      } finally {
        state.loading = false;
        render();
      }
    });
  }

  (async () => {
    try {
      await loadRecords();
    } catch (err) {
      console.error(err);
    } finally {
      state.loading = false;
      render();
    }
  })();
}

initRecordsTable();