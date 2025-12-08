class ValidationError_3121 extends Error {
    constructor(message) {
        super(message);
        this.name = "ValidationError_3121"; 
    }
}

class DatabaseError_3121 extends Error {
    constructor(message) {
        super(message);
        this.name = "DatabaseError_3121";
    }
}

class UserService_3121 {
    static validateEmail_3121(email) {
        if (typeof email !== 'string' || !email.includes('@')) {
            throw new ValidationError_3121(`Format email tidak valid: "${email}"`);
        }
    }
    
    static validatePassword_3121(password) {
        if (typeof password !== 'string') {
            throw new ValidationError_3121("Password harus berupa teks!");
        }
        if (password.length < 8) {
            throw new ValidationError_3121("Password kependekan! Wajib minimal 8 karakter.");
        }
        if (!/[0-9]/.test(password)) {
            throw new ValidationError_3121("Password wajib mengandung minimal satu Angka.");
        }
        if (!/[a-z]/.test(password)) {
            throw new ValidationError_3121("Password wajib mengandung minimal satu Huruf Kecil.");
        }
        if (!/[A-Z]/.test(password)) {
            throw new ValidationError_3121("Password wajib mengandung minimal satu Huruf Besar.");
        }
    }

    static async login_3121(email, password) {
        try {
            console.log(`\n[Proses Login] Memulai autentikasi untuk: ${email}`);
            this.validateEmail_3121(email);
            this.validatePassword_3121(password);

            const user = await new Promise((resolve, reject) => {
                setTimeout(() => {
                    if (email === "admin@app.com") {
                        resolve({ id: 1, username: "AdminUser", email: email });
                    } else {
                        reject(new DatabaseError_3121(`User tidak ditemukan di database: ${email}`));
                    }
                }, 1000); 
            });

            return user;

        } catch (error) {
            throw error; 
        } finally {
            console.log("Cleanup login attempt (menutup koneksi DB sementara...)");
        }
    }
}

async function runTests_3121() {
    const scenarios = [
        { email: "admin@app.com", pass: "SecurePass123" }, 
        { email: "budi", pass: "123" },                   
        { email: "admin@app.com", pass: "lemah" },        
        { email: "guest@app.com", pass: "SecurePass123" }, 
        { email: 12345, pass: "SecurePass123" }            
    ];

    for (const data of scenarios) {
        try {
            const result = await UserService_3121.login_3121(data.email, data.pass);
            console.log(`Berhasil: Login sukses -> Selamat datang, ${result.username}!`);
            
        } catch (error) {
            if (error instanceof ValidationError_3121) {
                console.error(`Gagal Validasi: ${error.message}`);
            } 
            else if (error instanceof DatabaseError_3121) {
                console.error(`Gagal Database: ${error.message}`);
            } 
            else {
                console.error(`Error Sistem Lainnya: ${error.message}`);
            }
        }
    }
}

runTests_3121();