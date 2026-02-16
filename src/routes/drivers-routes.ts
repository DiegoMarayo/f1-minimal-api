import { FastifyInstance } from "fastify";
import { drivers } from "../data/drivers";


export async function driversRoutes(server: FastifyInstance){

    // listar todos
    server.get("/drivers", async () => {
        return drivers;
    });

    // listar por id
    server.get("/drivers/:id", async (request, reply) => {
    const { id } = request.params as { id: string };

    const driverId = Number(id);

    if (isNaN(driverId)) {
        return reply.status(400).send({ message: "Invalid driver id" });
    }

    const driver = drivers.find((d) => d.id === driverId);

    if (!driver) {
        return reply.status(404).send({ message: "Driver not found" });
    }
    return driver;
});

}