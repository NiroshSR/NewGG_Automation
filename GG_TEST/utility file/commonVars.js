
// utils/commonVars.js

// Function to generate a random 11-digit phone number starting with 149
function generatePhoneNumber() {
  const randomDigits = Math.floor(10000000 + Math.random() * 90000000); // 8 random digits
  return `149${randomDigits}`; // total 11 digits
}

export const commonVars = {
  baseUrl: 'https://ggapp.hk9999z.com/#/',
  adminUrl: 'https://ggadmin.hk9999z.com/',
  user: {
    phone: '14900009000',
    password: 'niro123456'
  },

  register: {
    get phone() {
      return generatePhoneNumber(); // new number every time accessed
    },
    password: 'niro123456'
  }
};