import { supabase } from './supabase.js';

const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', async function (event) {
    event.preventDefault();

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    try {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password
        });

        if (error) throw error;

        const user = data.user;
        

        const { data: profile, error: profileError } = await supabase
            .from('profiles')
            .select('account_type')
            .eq('id', user.id)
            .single();

        if (profileError) throw profileError;
if (!profile) {
    throw new Error('Your profile was not found. Please contact support.');
}

        if (profile.account_type === 'owner') {
            window.location.href = 'Owner-dashboard.html';
        } else if (profile.account_type === 'student') {
            window.location.href = 'index.html';
        } else if (profile.account_type === 'admin') {
            window.location.href = 'Admin.html';
        } else {
            alert('Your account type is not recognised.');
        }

    } catch (error) {
        alert('Login failed: ' + error.message);
    }
});