import { FastifyInstance } from "fastify";
import { teams } from "../data/teams";


export async function teamsRoutes(server: FastifyInstance){

    // listar equipes
    server.get("/teams", async () => {
        return teams;
    });
}
