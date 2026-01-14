import user from "../framework/services";
import fixtures from "../framework/fixtures";

describe('Пользователь', () => {
    let userId = '';
    let token = '';

    const username = fixtures.username(8).toString();
    const password = fixtures.password(8).toString();
    const userData = { "userName": username, "password": password }
    test('Создание пользователя', async () => {
        const resReg = await user.reg(userData);
        expect(resReg.status).toBe(201);
        userId = resReg.body.userID;
    });

    test('Получение токена пользователя', async () => {
        const resGenToken = await user.genToken(userData);
        expect(resGenToken.status).toBe(200);
        token = resGenToken.body.token
    });

    test('Проверка авторизации пользователя', async () => {
        const resIsAuthorized = await user.auth(userData);
        expect(resIsAuthorized.status).toBe(200);
    });

    test('Удаление пользователя', async () => {
        const resDeleteUser = await user.delete(userId);
        expect(resDeleteUser.status).toBe(200);
    });
})
