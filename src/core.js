(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.HomeRecordsCore = api;
})(globalThis, function () {
  const TYPES = ['Appliance', 'Home system', 'Repair', 'Renovation', 'Warranty', 'Other'];

  function localDate(value) {
    if (value instanceof Date) {
      if (!Number.isFinite(value.getTime())) return null;
      return new Date(value.getFullYear(), value.getMonth(), value.getDate());
    }
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
    const [year, month, date] = value.split('-').map(Number);
    const parsed = new Date(year, month - 1, date);
    return parsed.getFullYear() === year && parsed.getMonth() === month - 1 && parsed.getDate() === date ? parsed : null;
  }

  function daysUntil(dateValue, today = new Date()) {
    const date = localDate(dateValue);
    const start = localDate(today);
    if (!date || !start) return null;
    return Math.round((date.getTime() - start.getTime()) / 86400000);
  }

  function warrantyStatus(dateValue, today = new Date()) {
    if (!dateValue) return { state: 'none', label: 'No warranty date', days: null };
    const days = daysUntil(dateValue, today);
    if (days === null) return { state: 'invalid', label: 'Check warranty date', days: null };
    if (days < 0) return { state: 'expired', label: 'Expired', days };
    if (days === 0) return { state: 'today', label: 'Ends today', days };
    if (days <= 90) return { state: 'soon', label: `Ends in ${days}d`, days };
    return { state: 'active', label: 'Covered', days };
  }

  function validateRecord(record) {
    const errors = [];
    if (!record || typeof record.name !== 'string' || !record.name.trim()) errors.push('Add a name.');
    if (record && record.name && record.name.length > 100) errors.push('Name must be 100 characters or fewer.');
    if (!record || !TYPES.includes(record.kind)) errors.push('Choose a valid record type.');
    for (const field of ['date', 'warranty']) {
      if (record && record[field] && !localDate(record[field])) errors.push(`Enter a valid ${field === 'date' ? 'work' : 'warranty'} date.`);
    }
    return errors;
  }

  function matchesSearch(record, query) {
    const term = String(query || '').trim().toLocaleLowerCase();
    if (!term) return true;
    return [record.name, record.kind, record.brand, record.model, record.notes]
      .some(value => String(value || '').toLocaleLowerCase().includes(term));
  }

  function summarize(records, today = new Date()) {
    const statuses = records.map(record => warrantyStatus(record.warranty, today));
    return {
      total: records.length,
      active: statuses.filter(status => status.days !== null && status.days >= 0).length,
      soon: statuses.filter(status => status.days !== null && status.days >= 0 && status.days <= 90).length
    };
  }

  function sortRecords(records) {
    return [...records].sort((a, b) => {
      if (!a.warranty && !b.warranty) return a.name.localeCompare(b.name);
      if (!a.warranty) return 1;
      if (!b.warranty) return -1;
      return a.warranty.localeCompare(b.warranty) || a.name.localeCompare(b.name);
    });
  }

  return { TYPES, daysUntil, warrantyStatus, validateRecord, matchesSearch, summarize, sortRecords };
});
