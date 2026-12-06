import { supabase } from './supabase.js';

const registerForm = document.getElementById('registerForm');

registerForm.addEventListener('submit', async function (event) {
    event.preventDefault();

    const fullName = document.getElementById('fullname').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const password = document.getElementById('password').value;
    const accountType = document.getElementById('accountType').value;

    if (!accountType) {
        alert('Please choose an account type.');
        return;
    }

    const button = document.getElementById('registerButton');
    button.disabled = true;
    button.textContent = 'Creating Account...';

    const { data, error } = await supabase.auth.signUp({
        email: email,
        password: password,
        options: {
            data: {
                full_name: fullName,
                phone: phone,
                account_type: accountType
            }
        }
    });

    button.disabled = false;
    button.textContent = 'Create Account';

    if (error) {
        alert(error.message);
        return;
    }

    alert('Registration successful! Please check your email to confirm your account.');
    registerForm.reset();
});