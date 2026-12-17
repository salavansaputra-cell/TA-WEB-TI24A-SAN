# Role-Based Access Control (RBAC)

RBAC digunakan untuk membatasi akses pengguna berdasarkan role.

## Komponen

- decorators/roles.decorator.ts
  Menentukan role yang diperbolehkan mengakses endpoint.

- guards/roles.guard.ts
  Memeriksa role pengguna sebelum memberikan akses.

- guards/index.ts
  Mengekspor RolesGuard agar mudah digunakan.

## Role Pengguna

- ADMIN
- CUSTOMER

## Contoh Penggunaan

```ts
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
@Get('dashboard')
getDashboard() {
  return 'Dashboard Admin';
}