// src/utils/helpers.js
// Fungsi bantu: format harga dan validasi form.

export const formatRupiah = (value) => `Rp ${value.toLocaleString("id-ID")}`;

// Mengembalikan { errors, values }. Kalau errors kosong, berarti form valid.
export const validate = ({ name, origin, price, email }) => {
  const errors = {};
  const cleanName = name.trim();
  const priceNum = Number(price);

  if (cleanName.length < 3) errors.name = "Nama minimal 3 karakter.";
  if (!origin) errors.origin = "Pilih daerah asal.";
  if (price === "" || priceNum < 1000) errors.price = "Harga minimal Rp 1.000.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = "Format email tidak valid.";

  return {
    errors,
    values: { name: cleanName, origin, price: priceNum, email: email.trim() },
  };
};
