class FileNotFoundError_3121 extends Error {
    constructor(filename) {
        super(`File tidak ditemukan: ${filename}`);
        this.name = "FileNotFoundError_3121";
        this.filename = filename;
    }
}

class PermissionError_3121 extends Error {
    constructor(operation) {
        super(`Akses ditolak: tidak boleh membaca file rahasia`);
        this.name = "PermissionError_3121";
        this.operation = operation;
    }
}

class FileProcessor_3121 {
    static readFile_3121(filename) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (!filename || filename === "missing.txt") {
                    const err = new FileNotFoundError_3121(filename);
                    if (filename === "missing.txt") err.message = "File 'missing.txt' tidak ditemukan atau kosong";
                    if (!filename) err.message = "File '(kosong)' tidak ditemukan atau kosong";
                    reject(err);
                }
                else if (filename.includes("secret")) {
                    reject(new PermissionError_3121("read"));
                }
                else if (filename === "corrupt.txt") {
                     reject(new Error("File rusak, format tidak valid"));
                }
                else {
                    resolve("INI ISI FILE NORMAL");
                }
            }, 500);
        });
    }

    static processFileContent_3121(content) {
        if (typeof content !== 'string') throw new TypeError("Content harus berupa string");
        if (content.length === 0) throw new Error("File is empty");
        return content.toUpperCase();
    }

    static async processFileSafely_3121(filename) {
        try {
            const content = await this.readFile_3121(filename);
            const processed = this.processFileContent_3121(content);
            return processed;

        } catch (error) {
            const fName = filename === "" ? "(tanpa nama)" : filename;
            console.error(`Gagal memproses ${filename || ""}: ${error.message}`);
            
            throw error;
        } finally {
            const fName = filename === "" ? "(tanpa nama)" : filename;
            console.log(`Selesai memproses file: ${fName}`);
        }
    }
}

async function runTests_3121() {
    const files = ["data.txt", "missing.txt", "secret/config.txt", "", "corrupt.txt"];

    for (const file of files) {
        try {
            const result = await FileProcessor_3121.processFileSafely_3121(file);
            console.log(`Berhasil: ${file} ->`, result);
        } catch (error) {
            if (error instanceof FileNotFoundError_3121) {
                const fName = error.filename === "" ? "(kosong)" : error.filename;
                console.error(`File tidak ditemukan: ${fName}`);
            } else if (error instanceof PermissionError_3121) {
                console.error(`Akses ditolak: ${error.message}`);
            } else if (error instanceof TypeError) {
                console.error(`Tipe data salah: ${error.message}`);
            } else {
                console.error(`File rusak (Syntax): ${error.message}`);
            }
        }
    }
}

runTests_3121();