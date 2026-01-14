import supertest from "supertest";
import config from "./config";

const { baseUrl } = config;

const user = {
    reg: (payload) => {
        return supertest(baseUrl)
            .post("/Account/v1/User")
            .set("Accept", "application/json")
            .send(payload);
    },

    genToken: (payload) => {
        return supertest(baseUrl)
            .post("/Account/v1/GenerateToken")
            .set("Accept", "application/json")
            .send(payload);

    },

    auth: (payload) => {
        return supertest(baseUrl)
            .post("/Account/v1/Authorized")
            .set({ "Accept": "application/json", "Content-Type": "application/json" })
            .send(payload);
    },

    delete: (payload) => {
        return supertest(baseUrl)
            .delete(`/Account/v1/User/${payload}`)
            .set({ "Accept": "application/json" })
            .query({ UserId: payload });
    }
}

export default user;