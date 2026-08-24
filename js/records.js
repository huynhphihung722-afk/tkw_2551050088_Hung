const state = {
    records: [], query: "", category: "all", status: "all",
    sort: "date-desc", loading: true, error: null,
  };
  
  const UI = {
    loading: document.getElementById("state-loading"),
    error: document.getElementById("state-error"),
    empty: document.getElementById("state-empty"),
    data: document.getElementById("state-data"),
    tbody: document.getElementById("table-body"),
    rowTemplate: document.getElementById("row-template")
  };
  
  const sorters = {
    "date-desc": (a, b) => b.date.localeCompare(a.date),
    "amount-desc": (a, b) => b.amount - a.amount,
  };
  
  function debounce(fn, delay = 300) {
    let id;
    return (...args) => { clearTimeout(id); id = setTimeout(() => fn(...args), delay); };
  }
  
  function visibleRecords() {
    const q = state.query.trim().toLowerCase();
    return state.records
      .filter((r) => state.category === "all" || r.category === state.category)
      .filter((r) => state.status === "all" || r.status === state.status)
      .filter((r) => !q || r.trader.toLowerCase().includes(q))
      .sort(sorters[state.sort]);
  }
  
  function render() {
    // Ẩn tất cả trạng thái trước
    UI.loading.classList.add("hidden");
    UI.error.classList.add("hidden");
    UI.empty.classList.add("hidden");
    UI.data.classList.add("hidden");
  
    if (state.loading) {
      UI.loading.classList.remove("hidden");
      return;
    }
    
    if (state.error) {
      UI.error.textContent = state.error;
      UI.error.classList.remove("hidden");
      return;
    }
  
    const filtered = visibleRecords();
    if (filtered.length === 0) {
      UI.empty.classList.remove("hidden");
      return;
    }
  
    UI.data.classList.remove("hidden");
    
    // Dựng DOM an toàn
    const rows = filtered.map(record => {
      const row = UI.rowTemplate.content.firstElementChild.cloneNode(true);
      row.querySelector("[data-cell='id']").textContent = record.id;
      row.querySelector("[data-cell='trader']").textContent = record.trader;
      row.querySelector("[data-cell='category']").textContent = record.category;
      row.querySelector("[data-cell='status']").textContent = record.status;
      row.querySelector("[data-cell='amount']").textContent = record.amount;
      row.querySelector("[data-cell='date']").textContent = record.date;
      
      row.querySelector(".delete-btn").addEventListener("click", () => {
        state.records = state.records.filter(r => r.id !== record.id);
        saveData();
        render();
      });
      return row;
    });
    
    UI.tbody.replaceChildren(...rows);
  }
  
  function saveData() {
    localStorage.setItem("recordsData", JSON.stringify(state.records));
  }
  
  async function loadRecords(forceReset = false) {
    state.loading = true;
    state.error = null;
    render();
  
    try {
      let data = localStorage.getItem("recordsData");
      if (!data || forceReset) {
        const res = await fetch("./data/records.json");
        if (!res.ok) throw new Error(`Máy chủ trả về ${res.status}`);
        data = await res.text();
        localStorage.setItem("recordsData", data);
      }
      state.records = JSON.parse(data);
    } catch (err) {
      state.error = `Không tải được dữ liệu: ${err.message}`;
    } finally {
      state.loading = false;
      render();
    }
  }
  
  // Bắt sự kiện người dùng
  document.getElementById("search-input").addEventListener("input", debounce((e) => {
    state.query = e.target.value;
    render();
  }, 300));
  
  document.getElementById("filter-category").addEventListener("change", (e) => {
    state.category = e.target.value;
    render();
  });
  
  document.getElementById("filter-status").addEventListener("change", (e) => {
    state.status = e.target.value;
    render();
  });
  
  document.getElementById("sort-order").addEventListener("change", (e) => {
    state.sort = e.target.value;
    render();
  });
  
  document.getElementById("btn-reset").addEventListener("click", () => loadRecords(true));
  
  // Khởi chạy
  loadRecords();