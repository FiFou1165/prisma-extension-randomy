import { Prisma } from '@prisma/client/extension';
export declare const prismaExtensionRandomy: (client: any) => import("@prisma/client/extension").PrismaClientExtends<import("@prisma/client/runtime/client").InternalArgs<{}, {
    $allModels: {
        findRandom<T>(this: T, { take, select, where }: {
            take: number;
            select?: Prisma.Args<T, "findMany">["select"];
            where?: Prisma.Args<T, "findMany">["where"];
        }): Promise<any>;
    };
}, {}, {}>>;
//# sourceMappingURL=index.d.ts.map