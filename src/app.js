(() => {
  const core = window.HomeRecordsCore;
  const dbName = 'home-records-hub';
  const storeName = 'records';
  let db;
  let records = [];
  const $ = selector => document.querySelector(selector);

  function openDatabase() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(dbName, 1);
      request.onupgradeneeded = () => request.result.createObjectStore(storeName, { keyPath: 'id' });
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  function transact(mode, action) {
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(storeName, mode);
      const request = action(transaction.objectStore(storeName));
      transaction.oncomplete = () => resolve(request?.result);
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error);
    });
  }

  function notify(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.style.display = 'block';
    clearTimeout(notify.timer);
    notify.timer = setTimeout(() => { toast.style.display = 'none'; }, 2200);
  }

  function appendText(parent, tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    element.textContent = text;
    parent.append(element);
    return element;
  }

  function formatDate(value) {
    const [year, month, date] = value.split('-').map(Number);
    return new Date(year, month - 1, date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function makeButton(label, className, onClick) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = className;
    button.textContent = label;
    button.addEventListener('click', onClick);
    return button;
  }

  function render() {
    const summary = core.summarize(records);
    $('#total').textContent = summary.total;
    $('#active').textContent = summary.active;
    $('#soon').textContent = summary.soon;
    const list = $('#list');
    list.replaceChildren();
    const visible = core.sortRecords(records).filter(record => core.matchesSearch(record, $('#search').value));
    if (visible.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty';
      appendText(empty, 'b', '', records.length ? 'No matching records' : 'No home records yet');
      appendText(empty, 'span', '', records.length ? 'Try another name, brand, or contractor.' : 'Add an appliance, repair, renovation, or warranty to get started.');
      list.append(empty);
      return;
    }

    for (const record of visible) {
      const item = document.createElement('article');
      item.className = 'item';
      const top = document.createElement('div');
      top.className = 'itemtop';
      const title = document.createElement('div');
      title.className = 'name';
      title.append(document.createTextNode(record.name));
      appendText(title, 'span', 'kind', record.kind);
      const status = core.warrantyStatus(record.warranty);
      appendText(top, 'span', `badge${status.state === 'soon' || status.state === 'today' ? ' soon' : status.state === 'expired' ? ' expired' : ''}`, status.label);
      top.prepend(title);
      item.append(top);

      const details = [record.brand, record.model].filter(Boolean).join(' · ');
      if (details) appendText(item, 'div', 'meta', details);
      if (record.date) appendText(item, 'div', 'meta', `Purchase / work date: ${formatDate(record.date)}`);
      if (record.warranty) appendText(item, 'div', 'meta', `Warranty ends: ${formatDate(record.warranty)}`);
      if (record.notes) appendText(item, 'div', 'meta', record.notes);

      const actions = document.createElement('div');
      actions.className = 'itemactions';
      if (record.file) {
        actions.append(makeButton(`Open ${record.fileName}`, 'small', () => {
          const url = URL.createObjectURL(record.file);
          const link = document.createElement('a');
          link.href = url;
          link.target = '_blank';
          link.rel = 'noopener';
          link.click();
          setTimeout(() => URL.revokeObjectURL(url), 60000);
        }));
      }
      actions.append(makeButton('Delete', 'small delete', async () => {
        if (!window.confirm(`Delete “${record.name}” and its attached file?`)) return;
        await transact('readwrite', store => store.delete(record.id));
        records = records.filter(value => value.id !== record.id);
        render();
        notify('Record deleted');
      }));
      item.append(actions);
      list.append(item);
    }
  }

  async function start() {
    try {
      db = await openDatabase();
      records = await transact('readonly', store => store.getAll());
      render();
    } catch {
      $('#list').replaceChildren();
      const empty = document.createElement('div');
      empty.className = 'empty';
      appendText(empty, 'b', '', 'Browser storage is unavailable');
      appendText(empty, 'span', '', 'Open this page in a current browser with IndexedDB enabled.');
      $('#list').append(empty);
    }
  }

  $('#search').addEventListener('input', render);
  $('#record-form').addEventListener('submit', async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const file = $('#file').files[0] || null;
    const record = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      name: $('#name').value.trim(), kind: $('#kind').value,
      brand: $('#brand').value.trim(), model: $('#model').value.trim(),
      date: $('#date').value, warranty: $('#warranty').value,
      notes: $('#notes').value.trim(), file, fileName: file?.name || ''
    };
    const errors = core.validateRecord(record);
    if (errors.length) { notify(errors[0]); return; }
    try {
      await transact('readwrite', store => store.put(record));
      records.push(record);
      form.reset();
      render();
      notify('Home record saved');
    } catch {
      notify('Could not save this record. Check available browser storage.');
    }
  });

  start();
})();
