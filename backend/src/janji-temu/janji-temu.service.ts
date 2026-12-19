import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { AkunJwt, adalahStaf } from '../auth/akun-jwt.js';
import { CreateJanjiTemuDto } from './dto/create-janji-temu.dto.js';
import { UpdateJanjiTemuDto } from './dto/update-janji-temu.dto.js';
import { JanjiTemu, StatusJanji } from './entities/janji-temu.entity.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class JanjiTemuService {
  constructor(private readonly prisma: PrismaService) {}

  // Staf melihat semua janji; pasien cuma melihat punya sendiri.
  private filterPemilik(akun: AkunJwt) {
    return adalahStaf(akun) ? {} : { userId: akun.sub };
  }

  private async cekBentrok(
    dokter: string,
    jam: string,
    tanggal: Date,
    kecualiId?: number,
  ) {
    const mulai = new Date(tanggal);
    mulai.setUTCHours(0, 0, 0, 0);
    const sampai = new Date(mulai);
    sampai.setUTCDate(sampai.getUTCDate() + 1);

    const jadwalDipakai = await this.prisma.janjiTemu.findFirst({
      where: {
        dokter,
        jam,
        tanggal: { gte: mulai, lt: sampai },
        ...(kecualiId ? { id: { not: kecualiId } } : {}),
      },
    });

    if (jadwalDipakai) {
      throw new ConflictException(
        'Jadwal dokter tersebut sudah dipesan pada tanggal dan jam yang sama',
      );
    }
  }

  async create(
    createJanjiTemuDto: CreateJanjiTemuDto,
    akun: AkunJwt,
  ): Promise<JanjiTemu> {
    const mulai = new Date(`${createJanjiTemuDto.tanggal}T00:00:00.000Z`);

    await this.cekBentrok(
      createJanjiTemuDto.dokter,
      createJanjiTemuDto.jam,
      mulai,
    );

    const janjiBaru = await this.prisma.janjiTemu.create({
      data: {
        namaPasien: createJanjiTemuDto.namaPasien,
        noHp: createJanjiTemuDto.noHp,
        dokter: createJanjiTemuDto.dokter,
        tanggal: mulai,
        jam: createJanjiTemuDto.jam,
        keluhan: createJanjiTemuDto.keluhan,
        // Pasien tidak boleh membuat janji yang sudah dikonfirmasi.
        status: adalahStaf(akun)
          ? (createJanjiTemuDto.status ?? 'Menunggu')
          : 'Menunggu',
        // Janji yang dibuat pasien otomatis melekat ke akunnya.
        // Kalau staf yang buat atas nama pasien, userId kosong.
        userId: adalahStaf(akun) ? null : akun.sub,
      },
    });

    return janjiBaru as JanjiTemu;
  }

  async findAll(akun: AkunJwt): Promise<JanjiTemu[]> {
    const daftarJanji = await this.prisma.janjiTemu.findMany({
      where: this.filterPemilik(akun),
      orderBy: [{ tanggal: 'asc' }, { jam: 'asc' }, { id: 'asc' }],
    });

    return daftarJanji as JanjiTemu[];
  }

  async getStatistik(akun: AkunJwt) {
    const where = this.filterPemilik(akun);

    const [total, perStatus] = await Promise.all([
      this.prisma.janjiTemu.count({ where }),
      this.prisma.janjiTemu.groupBy({
        by: ['status'],
        where,
        _count: { status: true },
        orderBy: { status: 'asc' },
      }),
    ]);

    return {
      total,
      perStatus: perStatus.map((item) => ({
        status: item.status,
        jumlah: item._count.status,
      })),
    };
  }

  private async pastiAda(id: number) {
    const janji = await this.prisma.janjiTemu.findUnique({ where: { id } });

    if (!janji) {
      throw new NotFoundException(`Janji temu dengan id ${id} tidak ditemukan`);
    }

    return janji;
  }

  // findFirst + filter pemilik: janji orang lain dianggap tidak ada (nggak kebocoran).
  private async cariMilikSendiri(id: number, akun: AkunJwt) {
    const janji = await this.prisma.janjiTemu.findFirst({
      where: { id, ...this.filterPemilik(akun) },
    });

    if (!janji) {
      throw new NotFoundException(`Janji temu dengan id ${id} tidak ditemukan`);
    }

    return janji;
  }

  async findOne(id: number, akun: AkunJwt): Promise<JanjiTemu> {
    const janji = await this.cariMilikSendiri(id, akun);
    return janji as JanjiTemu;
  }

  async update(
    id: number,
    updateJanjiTemuDto: UpdateJanjiTemuDto,
    akun: AkunJwt,
  ): Promise<JanjiTemu> {
    const janjiLama = await this.cariMilikSendiri(id, akun);

    const dokter = updateJanjiTemuDto.dokter ?? janjiLama.dokter;
    const jam = updateJanjiTemuDto.jam ?? janjiLama.jam;
    const tanggal = updateJanjiTemuDto.tanggal
      ? new Date(updateJanjiTemuDto.tanggal)
      : janjiLama.tanggal;

    if (
      dokter !== janjiLama.dokter ||
      jam !== janjiLama.jam ||
      tanggal.getTime() !== janjiLama.tanggal.getTime()
    ) {
      await this.cekBentrok(dokter, jam, tanggal, id);
    }

    const { status, ...dataLain } = updateJanjiTemuDto;

    const janjiTerubah = await this.prisma.janjiTemu.update({
      where: { id },
      data: {
        ...dataLain,
        ...(tanggal !== janjiLama.tanggal ? { tanggal } : {}),
        // Pasien tidak boleh mengubah statusnya sendiri jadi 'Konfirmasi'.
        ...(adalahStaf(akun) && status ? { status } : {}),
      },
    });

    return janjiTerubah as JanjiTemu;
  }

  // Endpoint khusus staf buat konfirmasi/menunggu.
  async ubahStatus(id: number, status: StatusJanji): Promise<JanjiTemu> {
    await this.pastiAda(id);

    const janjiTerubah = await this.prisma.janjiTemu.update({
      where: { id },
      data: { status },
    });

    return janjiTerubah as JanjiTemu;
  }

  async remove(id: number, akun: AkunJwt): Promise<JanjiTemu> {
    await this.cariMilikSendiri(id, akun);

    const janjiDihapus = await this.prisma.janjiTemu.delete({ where: { id } });
    return janjiDihapus as JanjiTemu;
  }
}
