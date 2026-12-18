-- Akun dibedakan jadi pasien dan staf.
-- Default 'pasien' supaya akun lama otomatis tetap bisa dipakai.
ALTER TABLE "users" ADD COLUMN "role" TEXT NOT NULL DEFAULT 'pasien';

-- Janji temu diberi pemilik. Nullable supaya data lama tidak hilang.
ALTER TABLE "janji_temu" ADD COLUMN "userId" INTEGER;

ALTER TABLE "janji_temu"
  ADD CONSTRAINT "janji_temu_userId_fkey"
  FOREIGN KEY ("userId") REFERENCES "users"("id")
  ON DELETE SET NULL ON UPDATE CASCADE;

CREATE INDEX "janji_temu_userId_idx" ON "janji_temu"("userId");
