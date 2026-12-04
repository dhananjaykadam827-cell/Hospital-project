// Doctor data
const doctors = {
    1: {
        name: "Dr. Sarah Johnson",
        image: "images/doctor1.jpg",
        specialty: "Cardiologist",
        experience: "Dr. Johnson has over 15 years of experience in treating cardiovascular diseases. She specializes in interventional cardiology and has performed over 1000 successful procedures.",
        education: "• MD from Harvard Medical School\n• Fellowship in Cardiology at Mayo Clinic\n• Board Certified in Internal Medicine and Cardiology",
        publications: "• Published 25+ research papers in leading medical journals\n• Co-authored 'Modern Approaches to Cardiac Care'\n• Regular speaker at international cardiology conferences"
    },
    2: {
        name: "Dr. Bharat Atpadkar",
        image: "images/doctor2.jpg",
        specialty: "Gynecolgy",
        experience: "Cunsulted 10000 patients annully",
        education: "Heamorroids kidney stones skin diseases 10 years of experience , MD(HOM) , MUHS Nashik",
        publications: "Founded in 2018 started with single specility with day care now we are offfering multispecility with medical store with pathology lab with 10 beded hospital ."
    },
    3: {
        name: "Dr. Emily Rodriguez",
        image: "images/doctor3.jpg",
        specialty: "Pediatrician",
        experience: "Dr. Rodriguez has dedicated her career to pediatric care for over 10 years. She has treated over 4000 children and is known for her gentle approach to pediatric medicine.",
        education: "• MD from Yale School of Medicine\n• Pediatric Residency at Boston Children's Hospital\n• Fellowship in Pediatric Infectious Diseases",
        publications: "• Published research on childhood vaccination\n• Co-authored 'Pediatric Care Guidelines'\n• Regular speaker at pediatric conferences"
    }
};

// Initialize AOS
AOS.init({
    duration: 800,
    once: true
});

// Get modal elements
const doctorModal = document.getElementById('doctorModal');
const modalDoctorName = document.getElementById('modalDoctorName');
const modalDoctorImage = document.getElementById('modalDoctorImage');
const modalSpecialty = document.getElementById('modalSpecialty');
const modalExperience = document.getElementById('modalExperience');
const modalEducation = document.getElementById('modalEducation');
const modalPublications = document.getElementById('modalPublications');

// Show doctor details
function showDoctorDetails(doctorId) {
    const doctor = doctors[doctorId];
    
    // Update modal content
    modalDoctorName.textContent = doctor.name;
    modalDoctorImage.src = doctor.image;
    modalDoctorImage.alt = doctor.name;
    modalSpecialty.textContent = doctor.specialty;
    modalExperience.textContent = doctor.experience;
    modalEducation.textContent = doctor.education;
    modalPublications.textContent = doctor.publications;
    
    // Show modal
    doctorModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Add animation class
    doctorModal.classList.add('fade-in');
}

// Close doctor details
function closeDoctorDetails() {
    doctorModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    doctorModal.classList.remove('fade-in');
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === doctorModal) {
        closeDoctorDetails();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && doctorModal.style.display === 'block') {
        closeDoctorDetails();
    }
});

// Add hover effect to doctor cards
document.querySelectorAll('.doctor-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});

// Add hover effect to stat numbers
document.querySelectorAll('.stat-number').forEach(stat => {
    stat.addEventListener('mouseenter', () => {
        stat.style.transform = 'scale(1.1)';
    });
    
    stat.addEventListener('mouseleave', () => {
        stat.style.transform = 'scale(1)';
    });
});

// Add hover effect to buttons
document.querySelectorAll('.doctor-btn').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        btn.style.transform = 'translateY(-2px)';
    });
    
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translateY(0)';
    });
}); 