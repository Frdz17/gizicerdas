// lib/api.ts
interface ApiResponse<T = any> {
  data?: T;
  error?: string;
}

const API_BASE_URL = 'https://gizi-cerdas-api.vercel.app/api';

export const api = {
  // Authentication
  login: {
    parents: async (email: string, password: string): Promise<ApiResponse> => {
      return fetch(`${API_BASE_URL}/login/parents`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      }).then(res => res.json());
    },
    
    pegawai: async (email: string, password: string): Promise<ApiResponse> => {
      return fetch(`${API_BASE_URL}/login/pegawai`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      }).then(res => res.json());
    }
  },

  // Puskesmas endpoints
  puskesmas: {
    getAll: async (token: string): Promise<ApiResponse> => {
      return fetch(`${API_BASE_URL}/puskesmas`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }).then(res => res.json());
    },

    getById: async (id: string, token: string): Promise<ApiResponse> => {
      return fetch(`${API_BASE_URL}/puskesmas/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }).then(res => res.json());
    },

    create: async (data: {
      name: string;
      address: string;
      province: string;
      city: string;
      district: string;
      village: string;
      phone_number: string;
    }): Promise<ApiResponse> => {
      return fetch(`${API_BASE_URL}/puskesmas`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      }).then(res => res.json());
    },

    update: async (
      id: string,
      data: Partial<{
        name: string;
        address: string;
        city: string;
        district: string;
        phone_number: string;
      }>,
      token: string
    ): Promise<ApiResponse> => {
      return fetch(`${API_BASE_URL}/puskesmas/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
      }).then(res => res.json());
    },

    delete: async (id: string, token: string): Promise<ApiResponse> => {
      return fetch(`${API_BASE_URL}/puskesmas/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }).then(res => res.json());
    }
  },

  // ... existing login and puskesmas code ...

  parents: {
    getAll: async (token: string): Promise<ApiResponse> => {
      return fetch(`${API_BASE_URL}/parents`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }).then(res => res.json());
    },

    getById: async (nikParents: string, token: string): Promise<ApiResponse> => {
      return fetch(`${API_BASE_URL}/parents/${nikParents}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }).then(res => res.json());
    },

    create: async (data: {
      nik_parents: string;
      puskesmas_id: string;
      full_name: string;
      email: string;
      province: string;
      city: string;
      district: string;
      village: string;
      username: string;
      password: string;
    }): Promise<ApiResponse> => {
      return fetch(`${API_BASE_URL}/parents`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      }).then(res => res.json());
    },

    update: async (
      nikParents: string,
      data: Partial<{
        puskesmas_id: string;
        full_name: string;
        email: string;
        username: string;
        password: string;
      }>,
      token: string
    ): Promise<ApiResponse> => {
      return fetch(`${API_BASE_URL}/parents/${nikParents}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
      }).then(res => res.json());
    },

    delete: async (nikParents: string, token: string): Promise<ApiResponse> => {
      return fetch(`${API_BASE_URL}/parents/${nikParents}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }).then(res => res.json());
    }
  },

  children: {
    getAll: async (token: string): Promise<ApiResponse> => {
      return fetch(`${API_BASE_URL}/children`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }).then(res => res.json());
    },

    getById: async (nikAnak: string, token: string): Promise<ApiResponse> => {
      return fetch(`${API_BASE_URL}/children/${nikAnak}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }).then(res => res.json());
    },

    create: async (data: {
      nik_anak: string;
      nik_parents: string;
      name: string;
      gender: 'Laki_laki' | 'Perempuan';
      date_of_birth: string;
    }): Promise<ApiResponse> => {
      return fetch(`${API_BASE_URL}/children`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      }).then(res => res.json());
    },

    update: async (
      nikAnak: string,
      data: Partial<{
        name: string;
        gender: 'Laki_laki' | 'Perempuan';
        date_of_birth: string;
      }>,
      token: string
    ): Promise<ApiResponse> => {
      return fetch(`${API_BASE_URL}/children/${nikAnak}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
      }).then(res => res.json());
    },

    delete: async (nikAnak: string, token: string): Promise<ApiResponse> => {
      return fetch(`${API_BASE_URL}/children/${nikAnak}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }).then(res => res.json());
    }
  },

  pegawai: {
    getAll: async (token: string): Promise<ApiResponse> => {
      return fetch(`${API_BASE_URL}/pegawai`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }).then(res => res.json());
    },

    getById: async (employeeId: string, token: string): Promise<ApiResponse> => {
      return fetch(`${API_BASE_URL}/pegawai/${employeeId}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }).then(res => res.json());
    },

    create: async (data: {
      puskesmas_id: string;
      email: string;
      full_name: string;
      password: string;
      role: 'ADMIN' | 'DOKTER' | 'KEPALA_PUSKESMAS' | 'STAFF' | 'PERAWAT';
    }): Promise<ApiResponse> => {
      return fetch(`${API_BASE_URL}/pegawai`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      }).then(res => res.json());
    },

    update: async (
      employeeId: string,
      data: Partial<{
        puskesmas_id: string;
        email: string;
        full_name: string;
        password: string;
        role: 'ADMIN' | 'DOKTER' | 'KEPALA_PUSKESMAS' | 'STAFF' | 'PERAWAT';
      }>,
      token: string
    ): Promise<ApiResponse> => {
      return fetch(`${API_BASE_URL}/pegawai/${employeeId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
      }).then(res => res.json());
    },

    delete: async (employeeId: string, token: string): Promise<ApiResponse> => {
      return fetch(`${API_BASE_URL}/pegawai/${employeeId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }).then(res => res.json());
    }
  },

  growth: {
    create: async (data: {
      nik_anak: string;
      record_date: string;
      weight: number;
      height: number;
    }): Promise<ApiResponse> => {
      return fetch(`${API_BASE_URL}/growth`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      }).then(res => res.json());
    }
  }
};