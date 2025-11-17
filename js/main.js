export function redirect(page) {
    window.location.href = page;
}

export function save(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

export function load(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}

export function generateId() {
    return Date.now().toString();
}

export function showMsg(msg) {
    alert(msg);
}
