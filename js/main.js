// Carousel
let slideIndex = 0;
const showSlides = () => {
  const slides = document.getElementsByClassName("slides");
  const dots = document.getElementsByClassName("dot");
  if (slides.length === 0 || dots.length === 0) return; // Only run if carousel exists
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
    if (dots[i]) dots[i].classList.remove("active");
  }
  slideIndex++;
  if (slideIndex > slides.length) {slideIndex = 1}
  slides[slideIndex-1].style.display = "block";
  if (dots[slideIndex-1]) dots[slideIndex-1].classList.add("active");
  setTimeout(showSlides, 4000); 
};
if (document.getElementsByClassName("carousel").length > 0) {
  showSlides();
}

// Attendance Toggle
function toggleAttendance(button) {
  if (button.classList.contains('present')) {
    button.classList.remove('present');
    button.textContent = 'Mark Present';
    button.style.backgroundColor = '#0074D9';
  } else {
    button.classList.add('present');
    button.textContent = 'Present';
    button.style.backgroundColor = 'green';
  }
}

// Directory Search
function searchDirectory() {
  const input = document.getElementById("searchInput")?.value.toUpperCase();
  const table = document.getElementById("directoryTable");
  if (!input || !table) return;
  const tr = table.getElementsByTagName("tr");

  for (let i = 1; i < tr.length; i++) {
    const td = tr[i].getElementsByTagName("td")[0]; 
    if (td) {
      const txtValue = td.textContent || td.innerText;
      tr[i].style.display = txtValue.toUpperCase().indexOf(input) > -1 ? "" : "none";
    }
  }
}
