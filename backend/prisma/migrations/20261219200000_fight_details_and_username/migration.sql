-- AlterTable
ALTER TABLE "fights" ADD COLUMN     "city" TEXT,
ADD COLUMN     "endRound" SMALLINT,
ADD COLUMN     "isTitleFight" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "venue" TEXT;

-- AlterTable: existing users get "user_<id>" so the column can be required
ALTER TABLE "users" ADD COLUMN     "username" TEXT;
UPDATE "users" SET "username" = 'user_' || "id";
ALTER TABLE "users" ALTER COLUMN "username" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "users_username_key" ON "users"("username");
