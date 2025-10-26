// Inicializa EmailJS con tu clave pública
emailjs.init("AguHhe9Jzvmyc-nOW");

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", async function(e) {
    e.preventDefault();

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    const formData = {
        name: contactForm.name.value,
        email: contactForm.email.value,
        phone: contactForm.phone.value,
        message: contactForm.message.value
    };

    console.log("📤 Sending data to EmailJS:", formData);

    try {
        const response = await emailjs.send("service_jb01ybq", "template_3s27s8l", formData);
        console.log("✅ EmailJS response:", response);
        alert("✅ Your free estimate has been sent successfully!");
        contactForm.reset();
    } catch (error) {
        console.error("❌ Detailed EmailJS error:", error);
        alert("❌ There was an error sending your message. Check the console for details.");
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
    }
});