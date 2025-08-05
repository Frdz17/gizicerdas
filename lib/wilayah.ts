// lib/wilayah.ts
interface WilayahData {
  id: string;
  name: string;
  province_id?: string;
  regency_id?: string;
  district_id?: string;
}

const WILAYAH_API = 'https://emsifa.github.io/api-wilayah-indonesia/api';

export const wilayahService = {
  fetchProvinces: async (): Promise<WilayahData[]> => {
    try {
      const response = await fetch(`${WILAYAH_API}/provinces.json`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        mode: 'cors', // Enable CORS
        cache: 'default'
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return response.json();
    } catch (error) {
      console.error("Error fetching provinces:", error);
      return []; // Return empty array instead of throwing
    }
  },

  fetchRegencies: async (provinceId: string): Promise<WilayahData[]> => {
    try {
      const response = await fetch(`${WILAYAH_API}/regencies/${provinceId}.json`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        mode: 'cors',
        cache: 'default'
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return response.json();
    } catch (error) {
      console.error("Error fetching regencies:", error);
      return [];
    }
  },

  fetchDistricts: async (regencyId: string): Promise<WilayahData[]> => {
    try {
      const response = await fetch(`${WILAYAH_API}/districts/${regencyId}.json`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        mode: 'cors',
        cache: 'default'
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return response.json();
    } catch (error) {
      console.error("Error fetching districts:", error);
      return [];
    }
  },

  fetchVillages: async (districtId: string): Promise<WilayahData[]> => {
    try {
      const response = await fetch(`${WILAYAH_API}/villages/${districtId}.json`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        mode: 'cors',
        cache: 'default'
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return response.json();
    } catch (error) {
      console.error("Error fetching villages:", error);
      return [];
    }
  }
};