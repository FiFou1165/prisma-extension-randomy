import { Prisma } from '@prisma/client/extension'

export const prismaExtensionRandomy = Prisma.defineExtension({
    name: "prisma-extension-randomy",
    model: {
        $allModels: {
            async findRandom<T>(this: T, { take, select, where }: {
                take: number,
                select?: Prisma.Args<T, "findMany">['select'],
                where?: Prisma.Args<T, "findMany">['where']
            }) {
                const ctx = Prisma.getExtensionContext(this);
                const tableName = ctx.$name;

                const randomIds = await (ctx.$parent as any).$queryRawUnsafe(
                    `SELECT id FROM "${tableName}" ORDER BY RANDOM() LIMIT $1`,
                    take
                );

                if ((randomIds as Array<{ id: string | number }>).length === 0) return [];

                const results = await (ctx as any).findMany({
                    where: {
                        id: { in: randomIds.map((r: { id: string | number }) => r.id) },
                        ...(where || {})
                    },
                    select: select
                });
                
                return results;
            }
        },
    },
});