import fastify from "fastify";
import cors from "@fastify/cors";
import { driversRoutes } from "./routes/drivers-routes";
import { teamsRoutes } from "./routes/teams-routes";

const server = fastify({ logger: true });

server.register(cors, { origin: "*" });

server.setErrorHandler((error, request, reply) => {
    request.log.error(error);
    reply.code(500).send({ message: "Internal Server Error" });
});

// registrar rotas
server.register(driversRoutes);
server.register(teamsRoutes);

const start = async () => {
    try {
        await server.listen({ port: 3333, host: "0.0.0.0" });
        console.log("Server running on port 3333");
    } catch (err) {
        server.log.error(err);
        process.exit(1);
    }
};

start();
