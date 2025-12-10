(() => {
  // 1. Інтерфейс працівника
  interface Employee {
    id: number;
    name: string;
    surname: string;
    available: boolean;
    salary: number;
    category: Category;
  }

  // 2. Enum категорій
  enum Category {
    BusinessAnalyst,
    Developer,
    Designer,
    QA,
    ScrumMaster
  }

  // 3. Функція getAllWorkers
  function getAllWorkers(): Employee[] {
    return [
      { id: 1, name: "Ігор", surname: "Бойченко", available: false, salary: 1000, category: Category.Developer },
      { id: 2, name: "Олексій", surname: "Горбатюк", available: true, salary: 1500, category: Category.QA },
      { id: 3, name: "Тарас", surname: "Литвин", available: true, salary: 1600, category: Category.Designer },
      { id: 4, name: "Роман", surname: "Шипоша", available: true, salary: 1300, category: Category.Developer } // Твій запис
    ];
  }

  // 4. Функція logFirstAvailable
  function logFirstAvailable(workers: Employee[] = getAllWorkers()): void {
    const workerCount = workers.length;
    let firstAvailable: Employee | undefined;

    for (const worker of workers) {
      if (worker.available) {
        firstAvailable = worker;
        break;
      }
    }

    if (firstAvailable) {
      console.log(`Кількість працівників: ${workerCount}. Перший доступний: ${firstAvailable.name} ${firstAvailable.surname}`);
    } else {
      console.log(`Кількість працівників: ${workerCount}. Немає доступних працівників.`);
    }
  }

  // 5. Функція getWorkersSurnamesByCategory
  function getWorkersSurnamesByCategory(category: Category = Category.Designer): Array<string> {
    return getAllWorkers()
      .filter(w => w.category === category)
      .map(w => w.surname);
  }

  // 6. Функція logWorkersNames
  function logWorkersNames(names: string[]): void {
    names.forEach(name => console.log(name));
  }

  // 7. Стрілочна функція getWorkerByID
  const getWorkerByID = (id: number): string | undefined => {
    const worker = getAllWorkers().find(w => w.id === id);
    return worker ? `${worker.name} ${worker.surname}, Salary: ${worker.salary}` : undefined;
  };

  // 8. Функція createCustomerID
  function createCustomerID(name: string, id: number): string {
    return `*Ваше ім’я*: ${name}, *порядковий номер в списку*: ${id}`;
  }

  // 9. Змінна myID — виклик функції та виведення результату
  const myID: string = createCustomerID("Роман", 12);
  console.log(myID);

  // 10. Змінна idGenerator
  const idGenerator: (name: string, id: number) => string = createCustomerID;

  // 11. Функція createCustomer з необов’язковими параметрами
  function createCustomer(name: string, age?: number, city?: string): void {
    console.log(`Ім’я: ${name}`);
    if (age !== undefined) console.log(`Вік: ${age}`);
    if (city !== undefined) console.log(`Місто: ${city}`);
  }

  // 12. Функція checkoutWorkers
  function checkoutWorkers(customer: string, workerIDs: number[]): string[] {
    console.log(`Customer: ${customer}`);
    return workerIDs
      .map(id => getAllWorkers().find(w => w.id === id && w.available))
      .filter((w): w is Employee => Boolean(w))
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
