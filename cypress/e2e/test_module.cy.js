describe('123', () => {
    const LOGIN_URL = 'https://dev.profteam.su/login';

    beforeEach(() => {
        cy.visit(LOGIN_URL);
    });

    // it('Успешная авторизация работодателем и создание потребности', () => {
    //     cy.get('[autocomplete="username"]').type('testerEmployer');
    //     cy.get('[autocomplete="current-password"]').type('Password1');
    //
    //     cy.get('form', {timeout: 7000})
    //         .contains('button', ' Войти ')
    //         .should('not.be.disabled')
    //         .click();
    //
    //     cy.url({ timeout: 10000 }).should('not.include', '/login');
    //     cy.contains('p', 'Потребности').should('be.visible').click();
    //
    //     cy.contains('button', ' Создать потребность ', { timeout: 10000 })
    //         .should('be.visible')
    //         .click();
    //     cy.wait(1000);
    //
    //     cy.get('.desktop-modal').should('be.visible');
    //
    //     cy.get('.desktop-modal input[placeholder="Кладовщик"]').type('Кладовщик');
    //     cy.get('.desktop-modal input[value="По договорённости"]').check({ force: true });
    //     cy.get('.desktop-modal textarea[placeholder="Обязанности сотрудника"]').type('Обязанности сотрудника');
    //     cy.get('.desktop-modal textarea[placeholder="Ваши требования"]').type('Ваши требования');
    //     cy.wait(2000);
    //     cy.get('.desktop-modal')
    //         .contains('button', 'Создать потребность')
    //         .click({ force: true });
    //     cy.wait(2000);
    // });
    //
    // it('Успешная авторизация студентом и отклик на потребность', () => {
    //     cy.get('[autocomplete="username"]').type('scarione');
    //     cy.get('[autocomplete="current-password"]').type('Daun228!');
    //     cy.get('form', {timeout: 7000})
    //         .contains('button', ' Войти ')
    //         .should('not.be.disabled')
    //         .click();
    //
    //     cy.url({ timeout: 10000 }).should('not.include', '/login');
    //
    //     cy.contains('.header__label', 'Потребности')
    //         .should('be.visible')
    //         .click();
    //
    //     cy.wait(2000);
    //
    //     cy.get('.search-input__field[placeholder="Название..."]')
    //         .should('be.visible')
    //         .type('Кладовщик');
    //
    //     cy.get('.search-input__field').parent().find('svg')
    //         .should('be.visible')
    //         .click();
    //
    //     cy.wait(2000);
    //
    //     cy.contains('button', 'Откликнуться')
    //         .should('be.visible')
    //         .click({ force: true });
    //
    //     cy.wait(2000);
    //
    //
    // });
    // it('Успешная авторизация работадателем и взаимодействие с рабочем пространством', () => {
    //     cy.get('[autocomplete="username"]').type('testerEmployer');
    //     cy.get('[autocomplete="current-password"]').type('Password1');
    //
    //     cy.get('form', {timeout: 7000})
    //         .contains('button', ' Войти ')
    //         .should('not.be.disabled')
    //         .click();
    //
    //     cy.contains('p', 'Отклики')
    //         .should('be.visible')
    //         .click();
    //
    //     cy.wait(2000);
    //
    //     cy.contains('button', 'Рабочее пространство')
    //         .should('be.visible')
    //         .click();
    //
    //     cy.wait(2000);
    //
    //     const randomComment = `Комментарий ${Math.random().toString(36).substring(7)}`;
    //     cy.get('textarea[placeholder="Напишите комментарий..."]')
    //         .should('be.visible')
    //         .type(randomComment);
    //     cy.get('input[type="file"]').attachFile('test.txt');
    //     cy.wait(5000);
    //     cy.get('svg.send-message-icon').click({ force: true });
    //
    //     cy.wait(5000);
    //
    //     cy.contains('button', 'Потребность выполнена')
    //         .click({ force: true });
    //
    //     cy.wait(2000);
    //     cy.contains('Потребность выполнена', { timeout: 5000 }).should('be.visible');
    //
    // });

    // it('Негативный тест создания потребности - некорректный диапазон зарплаты', () => {
    //     cy.get('[autocomplete="username"]').type('testerEmployer');
    //     cy.get('[autocomplete="current-password"]').type('Password1');
    //
    //     cy.get('form', {timeout: 7000})
    //         .contains('button', ' Войти ')
    //         .should('not.be.disabled')
    //         .click();
    //
    //     cy.url({ timeout: 10000 }).should('not.include', '/login');
    //     cy.contains('p', 'Потребности').should('be.visible').click();
    //
    //     cy.contains('button', ' Создать потребность ', { timeout: 10000 })
    //         .should('be.visible')
    //         .click();
    //
    //     cy.wait(1000);
    //     cy.get('.desktop-modal').should('be.visible');
    //
    //     cy.get('.desktop-modal').within(() => {
    //         cy.get('input[placeholder="Кладовщик"]').type('Кладовщик');
    //
    //         cy.contains('.radio-component__label', 'По диапазону').click();
    //
    //         cy.get('input.form-input--number[placeholder="0"]')
    //             .first()
    //             .type('100');
    //
    //         cy.get('input.form-input--number[placeholder="100000"]')
    //             .first()
    //             .type('10');
    //
    //         cy.contains('Оба поля обязательные, числа положительные, должны соответствовать формату от 0 до 100000 ₽')
    //             .should('be.visible');
    //     });
    //
    // });
    //
    // it('Негативный тест создания потребности - некорректные символы', () => {
    //     cy.get('[autocomplete="username"]').type('testerEmployer');
    //     cy.get('[autocomplete="current-password"]').type('Password1');
    //
    //     cy.get('form', {timeout: 7000})
    //         .contains('button', ' Войти ')
    //         .should('not.be.disabled')
    //         .click();
    //
    //     cy.url({ timeout: 10000 }).should('not.include', '/login');
    //     cy.contains('p', 'Потребности').should('be.visible').click();
    //
    //     cy.contains('button', ' Создать потребность ', { timeout: 10000 })
    //         .should('be.visible')
    //         .click();
    //
    //     cy.wait(1000);
    //     cy.get('.desktop-modal').should('be.visible');
    //
    //     cy.get('.desktop-modal').within(() => {
    //         cy.get('input[placeholder="Кладовщик"]').type('///');
    //
    //         cy.contains('Обязательное поле, максимум 255 символов')
    //             .should('be.visible');
    //     });
    // });
    // it('Тест поиска потребностей' , () => {
    //     cy.get('[autocomplete="username"]').type('scarione');
    //     cy.get('[autocomplete="current-password"]').type('Daun228!');
    //     cy.get('form', {timeout: 7000})
    //         .contains('button', ' Войти ')
    //         .should('not.be.disabled')
    //         .click();
    //     cy.wait(2000);
    //     cy.contains('.header__label', 'Потребности')
    //         .should('be.visible')
    //         .click();
    //
    //     cy.wait(2000);
    //     cy.contains('.radio-component__label', 'По диапазону').click();
    //
    //     cy.get('input.form-input--number[placeholder="0"]')
    //         .first()
    //         .type('100');
    //
    //     cy.get('input.form-input--number[placeholder="100000"]')
    //         .first()
    //         .type('100000');
    //
    //     cy.get('path[d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"]')
    //         .parent()
    //         .click({ force: true });
    //
    //     cy.wait(2000);
    //
    //     cy.contains('.radio-component__label', 'По договорённости').click();
    //
    //     cy.wait(1000);
    //
    //     cy.contains('.radio-component__label', 'Любой').click();
    //
    //     cy.wait(2000);
    //
    //     cy.get('.form-select__selected').first().click();
    //
    //     cy.get('.form-select__option').contains('Очный').click();
    //     cy.wait(1000);
    //
    //     cy.get('.form-select__selected').first().click();
    //     cy.wait(500);
    //     cy.get('.form-select__option').contains('Дистант').click();
    //     cy.wait(1000);
    //
    //     cy.get('.form-select__selected').first().click();
    //     cy.wait(500);
    //     cy.get('.form-select__option').contains('Совмещенный').click();
    //
    //     cy.wait(2000);
    //
    //     cy.log('Тест поиска успешно завершен');
    // });


    it('Успешная авторизация работадателем и взаимодействие с рабочем пространством', () => {
        cy.get('[autocomplete="username"]').type('testerEmployer');
        cy.get('[autocomplete="current-password"]').type('Password1');

        cy.get('form', {timeout: 7000})
            .contains('button', ' Войти ')
            .should('not.be.disabled')
            .click();

        cy.contains('p', 'Отклики')
            .should('be.visible')
            .click();

        cy.wait(2000);

        cy.contains('button', 'Рабочее пространство')
            .should('be.visible')
            .click();

        cy.wait(2000);

        const randomComment = `Комментарий ${Math.random().toString(36).substring(7)}`;
        cy.get('textarea[placeholder="Напишите комментарий..."]')
            .should('be.visible')
            .type(randomComment);
        cy.get('input[type="file"]').attachFile('Throne-1.1.2-windows64-installer.exe');
        cy.wait(5000);
        cy.get('svg.send-message-icon').click({ force: true });

        cy.wait(5000);

        cy.contains('button', 'Потребность выполнена')
            .click({ force: true });

        cy.wait(2000);
        cy.contains('Потребность выполнена', { timeout: 5000 }).should('be.visible');

    });
});