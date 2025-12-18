const form = document.getElementById("bioForm");
const viewSection = document.getElementById("viewSection");
const result = document.getElementById("result");


form.addEventListener("submit", function (e) {
e.preventDefault();


result.innerHTML = `
<p><b>Name:</b> ${name.value}</p>
<p><b>Employee ID:</b> ${empid.value}</p>
<p><b>DOB:</b> ${dob.value}</p>
<p><b>Gender:</b> ${gender.value}</p>
<p><b>Email:</b> ${email.value}</p>
<p><b>Mobile:</b> ${mobile.value}</p>
<p><b>Department:</b> ${dept.value}</p>
<p><b>Address:</b> ${address.value}</p>
`;


viewSection.style.display = "block";
});


function downloadPDF() {
const { jsPDF } = window.jspdf;
const doc = new jsPDF();


doc.setFontSize(16);
doc.text("Employee Bio Data", 20, 20);


doc.setFontSize(12);
let y = 35;


doc.text(`Name: ${name.value}`, 20, y); y += 8;
doc.text(`Employee ID: ${empid.value}`, 20, y); y += 8;
doc.text(`DOB: ${dob.value}`, 20, y); y += 8;
doc.text(`Gender: ${gender.value}`, 20, y); y += 8;
doc.text(`Email: ${email.value}`, 20, y); y += 8;
doc.text(`Mobile: ${mobile.value}`, 20, y); y += 8;
doc.text(`Department: ${dept.value}`, 20, y); y += 8;
doc.text(`Address: ${address.value}`, 20, y);


doc.save("Employee_BioData.pdf");
}