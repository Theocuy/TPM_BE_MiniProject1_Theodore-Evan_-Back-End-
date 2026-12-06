// src/utils/asyncSim.js
// Simulasi proses asynchronous (Promise + setTimeout) seolah-olah memanggil server.

export const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const simulateLoad = async (data) => {
  await delay(1000);
  return data;
};

// Sesekali sengaja gagal (10%) supaya try...catch bisa dicoba.
export const simulateSave = async (action) => {
  await delay(800);
  if (Math.random() < 0.1) throw new Error(`Gagal ${action} data. Coba lagi.`);
};
