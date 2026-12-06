// src/app.js
// Titik masuk: menghubungkan event, data (state), dan tampilan (render).

import { getCoffees, findCoffee, addCoffee, updateCoffee, deleteCoffee } from "./data/state.js";
import { validate } from "./utils/helpers.js";
import { simulateLoad, simulateSave } from "./utils/asyncSim.js";
import {
  showStatus, renderList, getFormValues, showErrors,
  fillForm, resetForm, setBusy, getEditId,
} from "./ui/render.js";

const refresh = () => renderList(getCoffees(), { onEdit: handleEdit, onDelete: handleDelete });

const handleSubmit = async (event) => {
  event.preventDefault();

  const { errors, values } = validate(getFormValues());
  showErrors(errors);
  if (Object.keys(errors).length > 0) return;

  const editId = getEditId();
  setBusy(true);
  showStatus("Menyimpan...", "loading");

  try {
    await simulateSave("menyimpan");
    if (editId) updateCoffee(editId, values);
    else addCoffee(values);

    resetForm();
    refresh();
    showStatus(`"${values.name}" berhasil disimpan.`);
  } catch (error) {
    showStatus(error.message, "error"); // isi form tetap, user bisa coba lagi
  } finally {
    setBusy(false);
  }
};

function handleEdit(id) {
  const coffee = findCoffee(id);
  if (coffee) fillForm(coffee);
}

async function handleDelete(id) {
  const coffee = findCoffee(id);
  if (!coffee || !confirm(`Hapus "${coffee.name}"?`)) return;

  showStatus("Menghapus...", "loading");
  try {
    await simulateSave("menghapus");
    deleteCoffee(id);
    if (getEditId() === id) resetForm();
    refresh();
    showStatus(`"${coffee.name}" dihapus.`);
  } catch (error) {
    showStatus(error.message, "error");
  }
}

const init = async () => {
  document.querySelector("#coffee-form").addEventListener("submit", handleSubmit);
  document.querySelector("#cancel-btn").addEventListener("click", resetForm);

  showStatus("Memuat data...", "loading");
  try {
    await simulateLoad();
    refresh();
    showStatus("Data berhasil dimuat.");
  } catch (error) {
    showStatus(error.message, "error");
  }
};

init();
