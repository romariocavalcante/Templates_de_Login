// Estado da aplicação
let isSignIn = false;

// Elementos do DOM
const signInUpButton = document.getElementById('signIn-UpButton');
const signInElement = document.querySelector('.sign-in');
const signUpElement = document.querySelector('.sign-up');
const loginElement = document.querySelector('.login');
const h1SignUpElement = document.querySelector('.h1-sign-up');
const h1SignInElement = document.querySelector('.h1-sign-in');
const formSignIn = document.querySelector('.form-sign-in');
const formSignUp = document.querySelector('.form-sign-up');
const forms = document.querySelectorAll('form');

// Alternância entre Login e Sign Up
signInUpButton.addEventListener('click', toggleForms);

function toggleForms() {
    isSignIn = !isSignIn;
    
    // Animar elementos
    if (isSignIn) {
        signInElement.classList.add('move-right');
        signUpElement.classList.add('move-left');
        signInUpButton.textContent = 'VOLTAR';
    } else {
        signInElement.classList.remove('move-right');
        signUpElement.classList.remove('move-left');
        signInUpButton.textContent = 'ENTRAR';
    }

    // Alternar formulários
    formSignIn.classList.toggle('none');
    formSignUp.classList.toggle('none');

    // Alternar títulos
    loginElement.classList.add('transitioning');
    setTimeout(() => {
        h1SignUpElement.classList.toggle('none');
        h1SignInElement.classList.toggle('none');
        loginElement.classList.remove('transitioning');
    }, 300);
}

// Validação de formulário
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePassword(password) {
    return password.length >= 6;
}

function validateName(name) {
    return name.trim().length >= 3;
}

// Mostrar erro
function showError(input, message) {
    const errorSpan = input.parentElement.querySelector('.error');
    if (errorSpan) {
        errorSpan.textContent = message;
        input.classList.add('invalid');
    }
}

// Limpar erro
function clearError(input) {
    const errorSpan = input.parentElement.querySelector('.error');
    if (errorSpan) {
        errorSpan.textContent = '';
        input.classList.remove('invalid');
    }
}

// Validar formulário de Sign In
formSignIn.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const inputs = formSignIn.querySelectorAll('input[type="email"], input[type="password"]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            showError(input, 'Este campo é obrigatório');
            isValid = false;
        } else if (input.type === 'email' && !validateEmail(input.value)) {
            showError(input, 'Email inválido');
            isValid = false;
        } else if (input.type === 'password' && !validatePassword(input.value)) {
            showError(input, 'Senha deve ter no mínimo 6 caracteres');
            isValid = false;
        } else {
            clearError(input);
        }
    });
    
    if (isValid) {
        console.log('Formulário de Login válido');
        // Aqui você pode enviar os dados para o servidor
        alert('Login realizado com sucesso!');
        formSignIn.reset();
    }
});

// Validar formulário de Sign Up
formSignUp.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nameInput = formSignUp.querySelector('input[type="text"]');
    const emailInputs = formSignUp.querySelectorAll('input[type="email"]');
    const passwordInputs = formSignUp.querySelectorAll('input[type="password"]');
    let isValid = true;
    
    // Validar nome
    if (!nameInput.value.trim()) {
        showError(nameInput, 'Nome é obrigatório');
        isValid = false;
    } else if (!validateName(nameInput.value)) {
        showError(nameInput, 'Nome deve ter no mínimo 3 caracteres');
        isValid = false;
    } else {
        clearError(nameInput);
    }
    
    // Validar email
    emailInputs.forEach(input => {
        if (!input.value.trim()) {
            showError(input, 'Email é obrigatório');
            isValid = false;
        } else if (!validateEmail(input.value)) {
            showError(input, 'Email inválido');
            isValid = false;
        } else {
            clearError(input);
        }
    });
    
    // Validar senhas
    if (passwordInputs[0].value !== passwordInputs[1].value) {
        showError(passwordInputs[1], 'As senhas não coincidem');
        isValid = false;
    } else if (!validatePassword(passwordInputs[0].value)) {
        showError(passwordInputs[0], 'Senha deve ter no mínimo 6 caracteres');
        isValid = false;
    } else {
        clearError(passwordInputs[0]);
        clearError(passwordInputs[1]);
    }
    
    if (isValid) {
        console.log('Formulário de Cadastro válido');
        // Aqui você pode enviar os dados para o servidor
        alert('Cadastro realizado com sucesso!');
        formSignUp.reset();
    }
});

// Limpar erros ao digitar
forms.forEach(form => {
    const inputs = form.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            clearError(this);
        });
    });
});
