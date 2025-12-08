// bonus-login.js
const readline = require('readline');

class LoginError_3121 extends Error {
  constructor(message) {
    super(message);
    this.name = this.constructor.name;
  }
}

class ValidationError_3121 extends LoginError_3121 {}
class AuthError_3121 extends LoginError_3121 {}
class SystemError_3121 extends LoginError_3121 {}

const users_3121 = [
  { username: 'admin', password: 'admin123' },
  { username: 'user', password: 'user123' }
];

async function login_3121(username, password) {
  try {
    if (typeof username !== 'string' || typeof password !== 'string') {
      throw new ValidationError_3121("Username dan password harus berupa teks");
    }

    if (!username.trim() || !password.trim()) {
      throw new ValidationError_3121("Username dan password tidak boleh kosong");
    }

    if (username.trim().length < 4) {
      throw new ValidationError_3121("Username minimal 4 karakter");
    }

    if (password.trim().length < 6) {
      throw new ValidationError_3121("Password minimal 6 karakter");
    }

    const user = users_3121.find(u => 
      u.username.toLowerCase() === username.trim().toLowerCase()
    );

    if (!user) {
      throw new AuthError_3121("Username tidak terdaftar");
    }

    if (user.password !== password.trim()) {
      throw new AuthError_3121("Password salah");
    }

    return user.username;

  } catch (error) {
    if (error instanceof LoginError_3121) {
      throw error;
    }
    throw new SystemError_3121("Terjadi kesalahan sistem internal: " + error.message);
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const question_3121 = (query) => {
  return new Promise(resolve => rl.question(query, resolve));
};

async function main_3121() {
  let berhasilLogin = false;
  
  while (!berhasilLogin) {
    try {
      console.log("\n=== HALAMAN LOGIN ===");
      const username = await question_3121("Username: ");
      const password = await question_3121("Password: ");
      
      const namaUser = await login_3121(username, password);
      console.log(`\nLogin berhasil! Selamat datang, ${namaUser}!`);
      berhasilLogin = true;
      
    } catch (error) {
      if (error instanceof ValidationError_3121) {
        console.error(`\n[VALIDASI GAGAL] ${error.message}`);
      } 
      else if (error instanceof AuthError_3121) {
        console.error(`\n[AUTH ERROR] ${error.message}`);
      } 
      else if (error instanceof SystemError_3121) {
        console.error(`\n[ERROR SISTEM] ${error.message}`);
      } 
      else {
        console.error(`\n[ERROR TIDAK TERDUGA] ${error.message}`);
      }
    } finally {
      console.log("-".repeat(30));
      console.log("Proses login telah selesai");
      console.log("-".repeat(30) + "\n");
      if (berhasilLogin) {
        rl.close();
      }
    }
  }
}

main_3121().catch(err => {
  console.error("Error fatal:", err.message);
  rl.close();
});