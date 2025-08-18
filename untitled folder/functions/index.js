const handleFormSubmit = async (event) => {
    event.preventDefault(); // Prevents the form from submitting in the default way

    const serviceName = orderForm.dataset.serviceName;
    const formData = new FormData(orderForm);

    const data = {
        serviceName: serviceName,
        customerName: formData.get('customer-name'),
        customerEmail: formData.get('customer-email'),
        customerPhone: formData.get('customer-phone'),
        customerMessage: formData.get('customer-message')
    };

    const formMessage = document.getElementById('form-message');
    const submitBtn = document.getElementById('submit-btn');

    // Show loading state
    submitBtn.disabled = true;
    submitBtn.textContent = 'جاري الإرسال...';
    
    try {
        // Replace with your function's URL. The URL will be generated after you deploy the function.
        // For now, use a placeholder URL.
        const response = await fetch("https://us-central1-student-corner-9d6a9.cloudfunctions.net/submitOrder", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        if (response.ok) {
            formMessage.classList.remove('hidden');
            formMessage.textContent = 'تم إرسال طلبك بنجاح. سنتواصل معك قريبًا!';
            formMessage.classList.add('text-green-500');
            orderForm.reset();
        } else {
            formMessage.classList.remove('hidden');
            formMessage.textContent = 'حدث خطأ. يرجى المحاولة مرة أخرى.';
            formMessage.classList.add('text-red-500');
        }
    } catch (error) {
        formMessage.classList.remove('hidden');
        formMessage.textContent = 'فشل الإرسال. تحقق من اتصالك بالإنترنت.';
        formMessage.classList.add('text-red-500');
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'إرسال الطلب';
    }
};