"use server";

import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth";
import { prisma } from "../db";
import { checkAgentIds, checkMapId, cleanName } from "../validation/user-input";

export async function saveComposition(data: {
    name: string;
    mapId: string;
    agentIds: string[];
}): Promise<void> {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) throw new Error("Not authenticated");

    // On reconstruit l'objet champ par champ : rien d'autre que ces valeurs n'arrive en base.
    const mapId = checkMapId(data.mapId);
    await prisma.composition.create({
        data: {
            name:     cleanName(data.name),
            mapId,
            agentIds: checkAgentIds(data.agentIds),
            userId:   session.user.id,
        },
    });
    revalidatePath(`/maps/${mapId}`);
    revalidatePath("/compositions");
}

export async function deleteComposition(formData: FormData): Promise<void> {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) throw new Error("Not authenticated");

    const id = formData.get("id");
    if (typeof id !== "string" || !id) throw new Error("Missing composition id");

    const composition = await prisma.composition.findUnique({ where: { id } });
    if (!composition || composition.userId !== session.user.id) {
        throw new Error("Composition not found or access denied");
    }

    await prisma.composition.delete({ where: { id } });
    revalidatePath("/compositions");
}
