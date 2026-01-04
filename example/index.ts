
import { prisma } from '../prisma/prisma'

const user = await prisma.user.findRandom({ take: 1 })

console.log(user)