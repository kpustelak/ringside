-- CreateEnum
CREATE TYPE "Role" AS ENUM ('USER', 'ADMIN');

-- CreateEnum
CREATE TYPE "FightMethod" AS ENUM ('KO', 'TKO', 'UD', 'SD', 'MD', 'DQ', 'DRAW', 'NC');

-- CreateTable
CREATE TABLE "users" (
    "id" SERIAL NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'USER',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "weight_classes" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "limitKg" DECIMAL(5,2),

    CONSTRAINT "weight_classes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "boxers" (
    "id" SERIAL NOT NULL,
    "firstName" TEXT NOT NULL,
    "lastName" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "birthDate" DATE NOT NULL,
    "weightClassId" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "boxers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "fights" (
    "id" SERIAL NOT NULL,
    "redBoxerId" INTEGER NOT NULL,
    "blueBoxerId" INTEGER NOT NULL,
    "eventName" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "rounds" SMALLINT NOT NULL,
    "winnerId" INTEGER,
    "method" "FightMethod",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "fights_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ratings" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "fightId" INTEGER NOT NULL,
    "value" SMALLINT NOT NULL,
    "comment" VARCHAR(500),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ratings_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "weight_classes_name_key" ON "weight_classes"("name");

-- CreateIndex
CREATE UNIQUE INDEX "ratings_userId_fightId_key" ON "ratings"("userId", "fightId");

-- AddForeignKey
ALTER TABLE "boxers" ADD CONSTRAINT "boxers_weightClassId_fkey" FOREIGN KEY ("weightClassId") REFERENCES "weight_classes"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fights" ADD CONSTRAINT "fights_redBoxerId_fkey" FOREIGN KEY ("redBoxerId") REFERENCES "boxers"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fights" ADD CONSTRAINT "fights_blueBoxerId_fkey" FOREIGN KEY ("blueBoxerId") REFERENCES "boxers"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fights" ADD CONSTRAINT "fights_winnerId_fkey" FOREIGN KEY ("winnerId") REFERENCES "boxers"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ratings" ADD CONSTRAINT "ratings_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ratings" ADD CONSTRAINT "ratings_fightId_fkey" FOREIGN KEY ("fightId") REFERENCES "fights"("id") ON DELETE CASCADE ON UPDATE CASCADE;
