const prefix = 'english-training-lab-v1:';

export function read(key) {
  try { return JSON.parse(localStorage.getItem(prefix + key)); }
  catch { return null; }
}

export function save(key, value) {
  try {
    localStorage.setItem(prefix + key, JSON.stringify(value));
    return true;
  } catch { return false; }
}

export function route(course, unit, mode = 'integrated') {
  return '?course=' + course + '&unit=' + (unit+1) + '&mode=' + mode;
}
