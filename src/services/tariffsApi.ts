import { Tariff } from '../types/tariff';

export async function fetchTariffs(): Promise<Tariff[]> {
    try {
        const response = await fetch('https://t-core.fit-hub.pro/Test/GetTariffs');

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data: Tariff[] = await response.json();
        return data;
    } catch (error) {
        console.error('Failed to fetch tariffs:', error);
        return [];
    }
}

