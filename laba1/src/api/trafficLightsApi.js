const API_URL = import.meta.env.VITE_GAS_API_URL;

async function readData(response) {
    const result = await response.json();

    if (!response.ok || !result.ok) {
        throw new Error(result.error?.message || 'Помилка відповіді сервера.');
    }

    return result.data;
}

export async function listTrafficLights() {
    if (!API_URL) throw new Error('Додай адресу GAS Web App у файл .env.local.');

    const response = await fetch(`${API_URL}?action=list`);
    const data = await readData(response);
    return data.trafficLights;
}

export async function updateTrafficLightState(id, currentSignal) {
    if (!API_URL) throw new Error('Додай адресу GAS Web App у файл .env.local.');

    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'updateState', id, currentSignal }),
    });

    const data = await readData(response);
    return data.trafficLight;
}
