import { Prisma } from '@prisma/client/extension';
export const prismaExtensionRandomy = Prisma.defineExtension({
    name: "prisma-extension-randomy",
    model: {
        $allModels: {
            async findRandom({ take, select, where }) {
                const ctx = Prisma.getExtensionContext(this);
                const tableName = ctx.$name;
                const randomIds = await ctx.$parent.$queryRawUnsafe(`SELECT id FROM "${tableName}" ORDER BY RANDOM() LIMIT $1`, take);
                if (randomIds.length === 0)
                    return [];
                const results = await ctx.findMany({
                    where: {
                        id: { in: randomIds.map((r) => r.id) },
                        ...(where || {})
                    },
                    select: select
                });
                return results;
            }
        },
    },
});
//# sourceMappingURL=index.js.map