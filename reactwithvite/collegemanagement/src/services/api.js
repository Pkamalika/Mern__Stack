const API_BASE_URL = 'http://localhost:5000/api';

// Auth API calls
export const authAPI = {
  login: async (credentials) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        mode: 'cors',
        body: JSON.stringify(credentials)
      });
      const result = await response.json();
      console.log('Login response:', result);
      if (!response.ok) {
        return { success: false, message: result.message || `Server error: ${response.status}` };
      }
      return result;
    } catch (error) {
      console.error('Login API error:', error);
      return { success: false, message: 'Connection failed' };
    }
  },

  register: async (userData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        mode: 'cors',
        body: JSON.stringify(userData)
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Register API error:', error);
      return { success: false, message: 'Connection failed' };
    }
  }
};

// User Management API calls
export const userAPI = {
  getAll: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/users`);
      return await response.json();
    } catch (error) {
      console.error('Get users error:', error);
      return { success: false, message: 'Connection failed' };
    }
  },

  create: async (userData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
      return await response.json();
    } catch (error) {
      console.error('Create user error:', error);
      return { success: false, message: 'Connection failed' };
    }
  },

  update: async (id, userData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/users/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
      const result = await response.json();
      if (!response.ok) {
        return { success: false, message: result.message || 'Update failed' };
      }
      return result;
    } catch (error) {
      console.error('Update user error:', error);
      return { success: false, message: error.message || 'Connection failed' };
    }
  },

  delete: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/users/${id}`, {
        method: 'DELETE'
      });
      return await response.json();
    } catch (error) {
      console.error('Delete user error:', error);
      return { success: false, message: 'Connection failed' };
    }
  }
};

// Faculty API calls
export const facultyAPI = {
  getAll: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/faculty`);
      return await response.json();
    } catch (error) {
      console.error('Get faculty error:', error);
      return { success: false, message: 'Connection failed' };
    }
  },

  create: async (facultyData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/faculty`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(facultyData)
      });
      return await response.json();
    } catch (error) {
      console.error('Create faculty error:', error);
      return { success: false, message: 'Connection failed' };
    }
  },

  update: async (id, facultyData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/faculty/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(facultyData)
      });
      return await response.json();
    } catch (error) {
      console.error('Update faculty error:', error);
      return { success: false, message: 'Connection failed' };
    }
  },

  delete: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/faculty/${id}`, {
        method: 'DELETE'
      });
      return await response.json();
    } catch (error) {
      console.error('Delete faculty error:', error);
      return { success: false, message: 'Connection failed' };
    }
  }
};

// Admission API calls
export const admissionAPI = {
  getAll: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/admissions`);
      return await response.json();
    } catch (error) {
      console.error('Get admissions error:', error);
      return { success: false, message: 'Connection failed' };
    }
  },

  create: async (admissionData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/admissions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(admissionData)
      });
      return await response.json();
    } catch (error) {
      console.error('Create admission error:', error);
      return { success: false, message: 'Connection failed' };
    }
  },

  update: async (id, admissionData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/admissions/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(admissionData)
      });
      return await response.json();
    } catch (error) {
      console.error('Update admission error:', error);
      return { success: false, message: 'Connection failed' };
    }
  },

  delete: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/admissions/${id}`, {
        method: 'DELETE'
      });
      return await response.json();
    } catch (error) {
      console.error('Delete admission error:', error);
      return { success: false, message: 'Connection failed' };
    }
  }
};

// Department API calls
export const departmentAPI = {
  getAll: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/departments`);
      return await response.json();
    } catch (error) {
      console.error('Get departments error:', error);
      return { success: false, message: 'Connection failed' };
    }
  },

  create: async (deptData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/departments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(deptData)
      });
      return await response.json();
    } catch (error) {
      console.error('Create department error:', error);
      return { success: false, message: 'Connection failed' };
    }
  },

  update: async (id, deptData) => {
    try {
      const url = `${API_BASE_URL}/departments/${id}`;
      console.log('API UPDATE URL:', url);
      console.log('API UPDATE DATA:', deptData);
      const response = await fetch(url, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(deptData)
      });
      console.log('API Response Status:', response.status);
      const result = await response.json();
      console.log('API Response Data:', result);
      if (!response.ok) {
        return { success: false, message: result.message || 'Update failed' };
      }
      return result;
    } catch (error) {
      console.error('Update department error:', error);
      return { success: false, message: error.message || 'Connection failed' };
    }
  },

  delete: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/departments/${id}`, {
        method: 'DELETE'
      });
      return await response.json();
    } catch (error) {
      console.error('Delete department error:', error);
      return { success: false, message: 'Connection failed' };
    }
  }
};