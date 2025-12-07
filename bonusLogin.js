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
        if (typeof email !== 'string') {
            throw new Error("Input email harus berupa string");
        }
        if (!email.includes('@') || !email.includes('.')) {
            throw new ValidationError_3121(`Format email tidak valid: "${email}"`);
        }
    }

    static validatePassword_3121(password) {
        const strongRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/;
        
        if (!strongRegex.test(password)) {
            throw new ValidationError_3121("Password tidak aman (Wajib: 8+ char, Huruf Besar, Kecil, & Angka)");
        }
    }

    static async login_3121(email, password) {
        try {
            this.validateEmail_3121(email);
            this.validatePassword_3121(password);
            const user = await new Promise((resolve, reject) => {
                setTimeout(() => {
                    if (email === "admin@app.com") {
                        resolve({ id: 1, username: "SuperAdmin", role: "admin" });
                    } else {
                        reject(new DatabaseError_3121(`User dengan email '${email}' tidak ditemukan.`));
                    }
                }, 500);
            });

            return user;

        } catch (error) {
            throw error;
        } finally {
            console.log(`[Cleanup] Login attempt finished for: ${email || 'unknown'}`);
        }
    }
}

async function runLoginTests_3121() {
    console.log("=== MULAI PENGETESAN LOGIN (NPM: 3121) ===\n");

    const scenarios = [
        { email: "admin@app.com", pass: "RahasiaNegara123" }, 
        { email: "budi@gmail.com", pass: "RahasiaNegara123" }, 
        { email: "admin@app.com", pass: "lemah" },         
        { email: "admin-no-at.com", pass: "RahasiaNegara123" },
        { email: 12345, pass: "123" }                        
    ];

    for (const data of scenarios) {
        try {
            console.log(`> Mencoba login dengan: ${data.email}...`);
            const result = await UserService_3121.login_3121(data.email, data.pass);
            console.log(` Login Berhasil -> Selamat datang, ${result.username}!`);
            
        } catch (error) {
            if (error instanceof ValidationError_3121) {
                console.error(`  Validasi Gagal: ${error.message}`);
            } 
            else if (error instanceof DatabaseError_3121) {
                console.error(`  Database Error: ${error.message}`);
            } 
            else {
                console.error(` Error Sistem Kritis: ${error.message}`);
            }
        }
        console.log("-".repeat(50));
    }
}

runLoginTests_3121();