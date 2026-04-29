const bookingForm = document.querySelector("#bookingForm");
const formNote = document.querySelector("#formNote");

const today = new Date();
const isoToday = today.toISOString().split("T")[0];

const pickupDate = bookingForm.elements.pickupDate;
const returnDate = bookingForm.elements.returnDate;

pickupDate.min = isoToday;
returnDate.min = isoToday;

pickupDate.addEventListener("change", () => {
  returnDate.min = pickupDate.value || isoToday;
  if (returnDate.value && returnDate.value < returnDate.min) {
    returnDate.value = returnDate.min;
  }
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(bookingForm);
  const name = data.get("fullName").trim();
  const category = data.get("category");
  const start = data.get("pickupDate");
  const end = data.get("returnDate");
  const pickup = data.get("pickupPlace").trim();
  const dropoff = data.get("returnPlace").trim();

  if (end < start) {
    formNote.textContent = "La date de retour doit etre apres la date de depart.";
    return;
  }

  formNote.textContent = `Merci ${name}. Votre demande ${category} du ${start} au ${end}, depart ${pickup} et retour ${dropoff}, est prete pour confirmation.`;
  bookingForm.reset();
  pickupDate.min = isoToday;
  returnDate.min = isoToday;
});
