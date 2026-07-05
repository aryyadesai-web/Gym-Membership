document.addEventListener("submit", (event) => {
  const deleteButton = event.target.querySelector("button.btn-outline-danger");

  if (deleteButton && !confirm("Are you sure you want to delete this record?")) {
    event.preventDefault();
  }
});
