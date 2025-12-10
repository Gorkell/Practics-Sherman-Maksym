"use strict";
(() => {
    // 2. Enum категорій
    let Category;
    (function (Category) {
        Category[Category["BusinessAnalyst"] = 0] = "BusinessAnalyst";
        Category[Category["Developer"] = 1] = "Developer";
        Category[Category["Designer"] = 2] = "Designer";
        Category[Category["QA"] = 3] = "QA";
        Category[Category["ScrumMaster"] = 4] = "ScrumMaster";
    })(Category || (Category = {}));
    // 3. Функція getAllWorkers
    function getAllWorkers() {
        return [
            { id: 1, name: "Ігор", surname: "Бойченко", available: false, salary: 1000, category: Category.Developer },
            { id: 2, name: "Олексій", surname: "Горбатюк", available: true, salary: 1500, category: Category.QA },
            { id: 3, name: "Тарас", surname: "Литвин", available: true, salary: 1600, category: Category.Designer },
            { id: 4, name: "Роман", surname: "Шипоша", available: true, salary: 1300, category: Category.Developer } // Твій запис
        ];
    }
    // 4. Функція logFirstAvailable
    function logFirstAvailable(workers = getAllWorkers()) {
        const workerCount = workers.length;
        let firstAvailable;
        for (const worker of workers) {
            if (worker.available) {
                firstAvailable = worker;
                break;
            }
        }
        if (firstAvailable) {
            console.log(`Кількість працівників: ${workerCount}. Перший доступний: ${firstAvailable.name} ${firstAvailable.surname}`);
        }
        else {
            console.log(`Кількість працівників: ${workerCount}. Немає доступних працівників.`);
        }
    }
    // 5. Функція getWorkersSurnamesByCategory
    function getWorkersSurnamesByCategory(category = Category.Designer) {
        return getAllWorkers()
            .filter(w => w.category === category)
            .map(w => w.surname);
    }
    // 6. Функція logWorkersNames
    function logWorkersNames(names) {
        names.forEach(name => console.log(name));
    }
    // 7. Стрілочна функція getWorkerByID
    const getWorkerByID = (id) => {
        const worker = getAllWorkers().find(w => w.id === id);
        return worker ? `${worker.name} ${worker.surname}, Salary: ${worker.salary}` : undefined;
    };
    // 8. Функція createCustomerID
    function createCustomerID(name, id) {
        return `*Ваше ім’я*: ${name}, *порядковий номер в списку*: ${id}`;
    }
    // 9. Змінна myID — виклик функції та виведення результату
    const myID = createCustomerID("Роман", 12);
    console.log(myID);
    // 10. Змінна idGenerator
    const idGenerator = createCustomerID;
    // 11. Функція createCustomer з необов’язковими параметрами
    function createCustomer(name, age, city) {
        console.log(`Ім’я: ${name}`);
        if (age !== undefined)
            console.log(`Вік: ${age}`);
        if (city !== undefined)
            console.log(`Місто: ${city}`);
    }
    // 12. Функція checkoutWorkers
    function checkoutWorkers(customer, workerIDs) {
        console.log(`Customer: ${customer}`);
        return workerIDs
            .map(id => getAllWorkers().find(w => w.id === id && w.available))
            .filter((w) => Boolean(w))
            .map(w => `${w.name} ${w.surname}`);
    }
    // 13. Змінна myWorkers
    const myWorkers = checkoutWorkers("Шипоша", [1, 2, 3, 4]);
    myWorkers.forEach(w => console.log(w));
    // Запуск прикладів:
    logFirstAvailable();
    console.log(getWorkersSurnamesByCategory());
    console.log(getWorkerByID(4));
    console.log(idGenerator("Максим", 12));
    createCustomer("Максим", 18, "Харків");
})();
