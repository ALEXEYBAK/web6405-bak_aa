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
const status = document.getElementById('request-status');

form.addEventListener('submit', function (event) {
    event.preventDefault();
    const request = new ServiceRequest(
        form.elements.name.value,
        form.elements.email.value,
        form.elements.date.value,
        form.elements.service.value,
        form.elements.consent.checked
    );
    request.print();
    status.textContent = 'Данные заявки выведены в консоль.';
    form.reset();
});
