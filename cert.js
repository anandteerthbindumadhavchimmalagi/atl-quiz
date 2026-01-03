// cert.js

// Get the student name from localStorage
const studentName = localStorage.getItem("studentName");

// Insert the name into the certificate
document.getElementById("studentName").innerText = studentName;

// Function to download certificate as PNG
function downloadCertificate() {
    const certificate = document.querySelector(".certificate");

    html2canvas(certificate).then(canvas => {
        const link = document.createElement("a");
        link.download = studentName + "_ATL_Certificate.png";
        link.href = canvas.toDataURL("image/png");
        link.click();
    });
}

// Add event listener to the download button
document.querySelector(".download-btn").addEventListener("click", downloadCertificate);
