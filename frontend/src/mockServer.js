// Simple mock server for development
const mockUsers = [];

export const mockAuthService = {
  register: async (userData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Check if email already exists
        const existingUser = mockUsers.find(user => user.email === userData.email);
        if (existingUser) {
          reject({ message: 'Email already exists' });
          return;
        }

        // Add user to mock database
        const newUser = {
          id: Date.now(),
          ...userData,
          createdAt: new Date().toISOString()
        };
        mockUsers.push(newUser);
        
        console.log('Registered user:', newUser);
        resolve({ message: 'Registration successful', user: newUser });
      }, 1000);
    });
  },

  login: async (credentials) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = mockUsers.find(u => u.email === credentials.email && u.password === credentials.password);
        if (user) {
          resolve({ 
            message: 'Login successful', 
            token: 'mock-jwt-token', 
            user: { id: user.id, email: user.email, firstName: user.firstName } 
          });
        } else {
          reject({ message: 'Invalid email or password' });
        }
      }, 1000);
    });
  },

  forgotPassword: async (email) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Password reset email sent to:', email);
        resolve({ message: 'Password reset instructions sent to your email' });
      }, 1000);
    });
  },

  resetPassword: async (token, newPassword) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Password reset with token:', token);
        resolve({ message: 'Password reset successfully' });
      }, 1000);
    });
  }
};