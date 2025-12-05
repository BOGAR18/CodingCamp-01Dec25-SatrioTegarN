document.addEventListener('DOMContentLoaded', function() {
    // Dynamic welcome name with modal
    const welcomeNameElement = document.getElementById('welcomeName');
    const contactForm = document.getElementById('contactForm');
    const formOutput = document.getElementById('formOutput');

    function showNamePromptModal() {
        // Create modal
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 2000;
        `;

        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: white;
            padding: 2rem;
            border-radius: 15px;
            text-align: center;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            max-width: 400px;
            width: 90%;
        `;

        modalContent.innerHTML = `
            <h2>Welcome!</h2>
            <p>Please enter your name to personalize your experience.</p>
            <input type="text" id="nameInput" style="width: 100%; padding: 0.5rem; margin: 1rem 0; border: 1px solid #ccc; border-radius: 5px;">
            <button id="nameSubmit" style="background-color: #3498db; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer;">Submit</button>
        `;

        modal.appendChild(modalContent);
        document.body.appendChild(modal);

        const nameInput = modal.querySelector('#nameInput');
        const nameSubmit = modal.querySelector('#nameSubmit');

        nameSubmit.addEventListener('click', () => {
            const name = nameInput.value.trim();
            if (name) {
                welcomeNameElement.textContent = name;
                document.body.removeChild(modal);
            } else {
                alert('Please enter a name');
            }
        });

        nameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                nameSubmit.click();
            }
        });
    }

    // Trigger name prompt on first load
    showNamePromptModal();

    // Advanced Form Validation
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const message = document.getElementById('message').value;

        // Validation functions with more robust checks
        function validateName(name) {
            return /^[a-zA-Z\s]{2,50}$/.test(name);
        }

        function validateEmail(email) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
        }

        function validatePhone(phone) {
            return /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(phone);
        }

        // Detailed validation
        const validationResults = {
            name: validateName(name),
            email: validateEmail(email),
            phone: validatePhone(phone),
            message: message.trim().length > 10
        };

        const formErrors = Object.entries(validationResults)
            .filter(([key, value]) => !value)
            .map(([key]) => key);

        if (formErrors.length === 0) {
            // Simulate form submission with animation
            formOutput.innerHTML = 'Sending message...';
            formOutput.style.color = '#3498db';

            setTimeout(() => {
                formOutput.innerHTML = '✓ Message sent successfully! We will contact you soon.';
                formOutput.style.color = 'green';
                contactForm.reset();
            }, 1500);
        } else {
            // Show specific error messages
            const errorMessages = {
                name: 'Please enter a valid name (2-50 characters)',
                email: 'Please enter a valid email address',
                phone: 'Please enter a valid phone number',
                message: 'Message must be more than 10 characters'
            };

            formOutput.innerHTML = formErrors
                .map(error => errorMessages[error])
                .join('<br>');
            formOutput.style.color = 'red';
        }
    });
});