// src/data/state.js
// Data manager: menyimpan dan mengubah data (in-memory). Tidak menyentuh DOM.

let coffees = [
  { id: 1, name: "Gayo Wine", origin: "Aceh Gayo", price: 95000, email: "gayo@supplier.id" },
  { id: 2, name: "Toraja Sapan", origin: "Toraja", price: 88000, email: "toraja@supplier.id" },
];
let nextId = 3;

export const getCoffees = () => [...coffees];

export const findCoffee = (id) => coffees.find((c) => c.id === id);

export const addCoffee = (data) => {
  coffees.push({ id: nextId++, ...data });
};

export const updateCoffee = (id, data) => {
  const index = coffees.findIndex((c) => c.id === id);
  if (index !== -1) coffees[index] = { ...coffees[index], ...data };
};

export const deleteCoffee = (id) => {
  coffees = coffees.filter((c) => c.id !== id);
};
