import { httpClient } from './services';

export const apiClient = {
    async sentData(data) {
        const response = await httpClient.post(data);
        return response.data;
    },
}
