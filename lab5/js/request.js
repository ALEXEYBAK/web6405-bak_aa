class ServiceRequest {
    constructor(name, email, date, service, consent) {
        this.name = name;
        this.email = email;
        this.date = date;
        this.service = service;
        this.consent = consent;
    }

    print() {
        console.log(`Заявка в сервис
Имя: ${this.name}
Почта: ${this.email}
Дата: ${this.date}
Услуга: ${this.service}
Согласие: ${this.consent ? 'Да' : 'Нет'}`);
    }
}

const form = document.getElementById('request-form');
const requestStatus = document.getElementById('request-status');
const button = form.querySelector('button');
const fields = ['name', 'email', 'date', 'service', 'consent'];

function validateField(name) {
    const field = form.elements[name];
    let error = '';
    if (name === 'name' && field.value.trim().length < 2) {
        error = 'Введите имя (не менее двух символов).';
    }
    if (name === 'email' && (!field.value.trim() || !field.validity.valid)) {
        error = 'Введите корректную электронную почту.';
    }
    if (name === 'date') {
        const now = new Date();
        const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
        if (!field.value || field.value < today) {
            error = 'Выберите сегодняшнюю или будущую дату.';
        }
    }
    if (name === 'service' && !field.value) error = 'Выберите услугу.';
    if (name === 'consent' && !field.checked) error = 'Необходимо ваше согласие.';
    document.getElementById('hint-' + name).textContent = error;
    field.setAttribute('aria-invalid', String(Boolean(error)));
    return !error;
}

for (const name of fields) {
    const field = form.elements[name];
    field.addEventListener('input', () => validateField(name));
    field.addEventListener('change', () => validateField(name));
}

form.addEventListener('submit', async function (event) {
    event.preventDefault();
    const valid = fields.map(validateField).every(Boolean);
    if (!valid) {
        requestStatus.textContent = 'Исправьте ошибки в форме.';
        return;
    }
    const request = new ServiceRequest(
        form.elements.name.value.trim(),
        form.elements.email.value,
        form.elements.date.value,
        form.elements.service.value,
        form.elements.consent.checked
    );
    button.disabled = true;
    requestStatus.textContent = 'Отправка заявки...';
    try {
        const response = await fetch('http://localhost:8000/requests', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(request)
        });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        request.print();
        requestStatus.textContent = 'Заявка отправлена.';
        form.reset();
        for (const name of fields) form.elements[name].removeAttribute('aria-invalid');
    } catch (error) {
        requestStatus.textContent = 'Не удалось отправить заявку: ' + error.message;
    } finally {
        button.disabled = false;
    }
});
