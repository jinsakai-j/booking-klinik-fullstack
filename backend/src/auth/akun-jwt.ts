// Isi payload JWT yang dipakai semua endpoint setelah login.
export type AkunJwt = {
  sub: number;
  email: string;
  nama: string;
  role: string;
};

export function adalahStaf(akun: AkunJwt): boolean {
  return akun.role === 'staf';
}
