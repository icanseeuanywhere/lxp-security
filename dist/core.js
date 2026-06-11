const axios = require("axios");
const chalk = require("chalk");

const yukina = "https://raw.githubusercontent.com/YATIM69/Updated-lxp/refs/heads/main/Updated.json";

async function validate(phoneNumber, options = {}) {
    const showLog = options.showLog ?? true;

    if (showLog) {
        console.log(chalk.cyan.bold("╔════════════════════════════════════╗"));
        console.log(chalk.cyan.bold("║     「 乂 Security System 」       ║"));
        console.log(chalk.cyan.bold("╚════════════════════════════════════╝\n"));
    }

    if (!phoneNumber) {
        console.log(chalk.red.bold("[✗] Nomor WhatsApp tidak ditemukan!"));
        process.exit(1);
    }

    const cleanNumber = phoneNumber.toString().replace(/[\+\s\-]/g, "").trim();

    try {
        const res = await axios.get(yukina, { 
            timeout: 10000,
            headers: {
                'Cache-Control': 'no-cache',
                'Pragma': 'no-cache'
            }
        });

        const db = res.data;
        if (!db || !Array.isArray(db.numbers)) {
            throw new Error("Format database salah!");
        }

        const isAllowed = db.numbers.includes(cleanNumber);

        if (!isAllowed) {
            if (showLog) {
                console.log(chalk.red.bold(`[✗] Nomor ${cleanNumber} tidak terdaftar!`));
                console.log(chalk.red.bold("[✗] Akses ditolak.\n"));
            }
            process.exit(1);
        }

        if (showLog) {
            console.log(chalk.green.bold(`[✓] Nomor ${cleanNumber} terverifikasi!`));
            console.log(chalk.green.bold("[✓] Memulai sistem...\n"));
        }

        return { number: cleanNumber };

    } catch (err) {
        if (showLog) {
            console.log(chalk.red.bold("[✗] Database Error!"));
            console.log(chalk.red(`  ${err.message}\n`));
        }
        process.exit(1);
    }
}

module.exports = { validate };