const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lower = "abcdefghijklmnopqrstuvwxyz";
const digits = "0123456789";

const allChairs = upper + lower + digits + "!";

const fixtures = {
    password: (length) => {
        // обязателен хотя бы один спец. символ, цифра, прописная и строчная буквы
        if (length < 8) {
            console.error('Длина пароля не должна быть меньше 8 символов');
        } else {
            // если все ок, генерируем пароль
            const password = [
                upper[Math.floor(Math.random() * upper.length)],
                lower[Math.floor(Math.random() * lower.length)],
                digits[Math.floor(Math.random() * digits.length)],
                "!"
            ];

            for (let i = 4; i < length; i++) {
                password.push(allChairs[Math.floor(Math.random() * allChairs.length)]);
            };

            for (let i = password.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [password[i], password[j]] = [password[j], password[i]];
            }
            return password.join('');
        };
    },

    username: (length) => {
        if (length <= 0) {
            console.error('Имя не должно быть пустым');
        } else {
            const username = [upper[Math.floor(Math.random() * upper.length)]];
            for (i = 1; i < length; i++) {
                username.push(lower[Math.floor(Math.random() * lower.length)]);
            };
            return username.join('');
        }
    }

};

export default fixtures;